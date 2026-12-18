import { Injectable } from '@nestjs/common';
import { AppException } from '../../common/errors/app.exception.js';
import { readPrismaRequestError } from '../../common/errors/database-exception.js';
import { CATEGORY_IN_USE_FKEYS } from '../../common/errors/db-constraint-codes.js';
import {
  CategoryType,
  PrismaService,
  type PrismaTx,
} from '../../prisma/index.js';
import type { CreateCategoryDto } from './dto/create-category.dto.js';
import type { CategoryResponseDto } from './dto/category-response.dto.js';
import type { UpdateCategoryDto } from './dto/update-category.dto.js';

/** 回應的欄位（不含 userId） */
const RESPONSE_SELECT = {
  id: true,
  code: true,
  name: true,
  type: true,
  sortOrder: true,
  isActive: true,
} as const;

/** 自訂分類的 sortOrder 固定 50：排在系統分類（1–8）之後、「其他」（99）之前，彼此依名稱排（R12） */
const CUSTOM_SORT_ORDER = 50;

/** 每個人每種類型最多 10 個啟用中的自訂分類；停用的不算（R11） */
export const CUSTOM_CATEGORY_LIMIT = 10;

@Injectable()
export class CategoriesService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * GET /categories：系統分類（user_id 是 null）加上這位使用者的自訂分類（P1）。
   * 預設只回啟用中的；includeInactive = true 時一併回停用的（交易、帳單列表要顯示已停用分類的名稱）。
   * 排序：先類型（income 在前，依 enum 宣告順序），再 sortOrder、名稱，最後 id。
   * 系統分類的 sortOrder 收入、支出各自從 1 開始，「其他」是 99（D 的 seed），所以不能只依 sortOrder 排；
   * 自訂分類都是 50，彼此依名稱排（資料庫的字元碼順序，不是筆畫或注音）。
   */
  async findAll(
    userId: string,
    type?: CategoryType,
    includeInactive = false,
  ): Promise<CategoryResponseDto[]> {
    return this.prisma.category.findMany({
      where: {
        ...(includeInactive ? {} : { isActive: true }),
        OR: [{ userId: null }, { userId }],
        ...(type ? { type } : {}),
      },
      orderBy: [
        { type: 'asc' },
        { sortOrder: 'asc' },
        { name: 'asc' },
        { id: 'asc' },
      ],
      select: RESPONSE_SELECT,
    });
  }

  /**
   * POST /categories（P1，PRD 15.13）：新增自訂分類，code 是 null、sortOrder 是 50。
   * - 同類型已有同名的啟用中系統分類或自己的啟用中分類：409 CATEGORY_NAME_TAKEN。
   *   系統分類在這裡查；自己的分類由部分唯一索引 categories_user_active_name_key 擋（同時送兩次也擋得住）。
   * - 同類型啟用中已經 10 個：409 CATEGORY_LIMIT_REACHED。同一個資料庫交易裡先數再寫；
   *   兩個請求同時送出時可能變成 11 個，P1 接受（只是選單多一個，不會壞資料）。
   */
  async create(
    userId: string,
    dto: CreateCategoryDto,
  ): Promise<CategoryResponseDto> {
    return this.prisma.$transaction(async (tx) => {
      await this.assertNoSystemNameClash(tx, dto.type, dto.name);
      await this.assertUnderLimit(tx, userId, dto.type);
      return tx.category.create({
        data: {
          userId,
          name: dto.name,
          type: dto.type,
          sortOrder: CUSTOM_SORT_ORDER,
        },
        select: RESPONSE_SELECT,
      });
    });
  }

  /**
   * PATCH /categories/:id（P1）：改名、停用（isActive = false）或重新啟用。類型不能改（DTO 不收 type）。
   * - 停用後不出現在選單，歷史交易與帳單保留；已經用這個分類的帳單照常繳費（Q17）。
   * - 結果是啟用中、而且名稱變了或剛重新啟用時，檢查同名的系統分類；自己的分類由索引擋（R7）。
   * - 重新啟用時，同類型啟用中已經 10 個：409 CATEGORY_LIMIT_REACHED（R11）。
   * - 系統分類、別人的分類一律 404（R1）。
   */
  async update(
    userId: string,
    id: string,
    dto: UpdateCategoryDto,
  ): Promise<CategoryResponseDto> {
    return this.prisma.$transaction(async (tx) => {
      const current = await this.findOwn(tx, userId, id);
      const name = dto.name ?? current.name;
      const isActive = dto.isActive ?? current.isActive;
      const reactivating = isActive && !current.isActive;
      if (isActive && (name !== current.name || reactivating)) {
        await this.assertNoSystemNameClash(tx, current.type, name);
      }
      if (reactivating) await this.assertUnderLimit(tx, userId, current.type);
      return tx.category.update({
        where: { id },
        data: { name, isActive },
        select: RESPONSE_SELECT,
      });
    });
  }

  /**
   * DELETE /categories/:id（P1）：只限沒有交易、也沒有被帳單用過的自訂分類，否則 409 CATEGORY_IN_USE（請改用停用）。
   * 檢查之後、刪除之前剛好有人用這個分類記帳時，外鍵擋下（P2003），一樣回 CATEGORY_IN_USE。
   */
  async remove(userId: string, id: string): Promise<void> {
    await this.findOwn(this.prisma, userId, id);
    const [transaction, bill] = await Promise.all([
      this.prisma.transaction.findFirst({
        where: { categoryId: id },
        select: { id: true },
      }),
      this.prisma.bill.findFirst({
        where: { categoryId: id },
        select: { id: true },
      }),
    ]);
    if (transaction || bill) throw new AppException('CATEGORY_IN_USE');
    try {
      await this.prisma.category.delete({ where: { id } });
    } catch (error) {
      const info = readPrismaRequestError(error);
      if (
        info?.code === 'P2003' &&
        CATEGORY_IN_USE_FKEYS.some((name) => name === info.index)
      ) {
        throw new AppException('CATEGORY_IN_USE');
      }
      throw error;
    }
  }

  /**
   * body 引用的分類可以用：存在、啟用中、是系統分類或這位使用者自己的，而且類型相同。
   * 給 transactions 與 E 的帳單用；field 是錯誤 details 的欄位名稱。
   */
  async assertUsable(
    userId: string,
    categoryId: string,
    type: CategoryType,
    field = 'categoryId',
    db: PrismaTx = this.prisma,
  ): Promise<void> {
    const category = await db.category.findFirst({
      where: {
        id: categoryId,
        isActive: true,
        OR: [{ userId: null }, { userId }],
      },
      select: { type: true },
    });
    if (!category) throw AppException.forField('CATEGORY_NOT_FOUND', field);
    if (category.type !== type) {
      throw AppException.forField('CATEGORY_TYPE_MISMATCH', field);
    }
  }

  /** 自己的自訂分類（停用的也算）；系統分類、別人的、不存在的一律 404 */
  private async findOwn(
    db: PrismaTx,
    userId: string,
    id: string,
  ): Promise<{ name: string; type: CategoryType; isActive: boolean }> {
    const category = await db.category.findFirst({
      where: { id, userId },
      select: { name: true, type: true, isActive: true },
    });
    if (!category) {
      throw new AppException('CATEGORY_NOT_FOUND', { status: 404 });
    }
    return category;
  }

  /** 自訂分類不能跟同類型、啟用中的系統分類同名（部分唯一索引管不到 user_id 是 null 的列，R6） */
  private async assertNoSystemNameClash(
    db: PrismaTx,
    type: CategoryType,
    name: string,
  ): Promise<void> {
    const clash = await db.category.findFirst({
      where: { userId: null, type, name, isActive: true },
      select: { id: true },
    });
    if (clash) throw AppException.forField('CATEGORY_NAME_TAKEN', 'name');
  }

  /** 同類型啟用中的自訂分類已經 10 個時，不能再多一個（R11） */
  private async assertUnderLimit(
    db: PrismaTx,
    userId: string,
    type: CategoryType,
  ): Promise<void> {
    const count = await db.category.count({
      where: { userId, type, isActive: true },
    });
    if (count >= CUSTOM_CATEGORY_LIMIT) {
      throw new AppException('CATEGORY_LIMIT_REACHED');
    }
  }
}
