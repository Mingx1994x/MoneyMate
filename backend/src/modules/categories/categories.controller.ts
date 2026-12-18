import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import {
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { ParseIdPipe } from '../../common/id.js';
import { ApiAuth, ApiErrors } from '../../common/swagger/api-decorators.js';
import { CurrentUser, type AuthUser } from '../auth/index.js';
import { CategoriesService } from './categories.service.js';
import { CategoryListQueryDto } from './dto/category-list-query.dto.js';
import {
  CategoryListResponseDto,
  CategoryResponseDto,
} from './dto/category-response.dto.js';
import { CreateCategoryDto } from './dto/create-category.dto.js';
import { UpdateCategoryDto } from './dto/update-category.dto.js';

/**
 * categories（C）。系統分類（user_id 是 null）由 D 的 seed 建立，不能修改或刪除；
 * P1 起使用者可以新增、修改、停用、刪除自己的分類（PRD 15.13），自訂分類沒有 code。
 */
@ApiTags('categories')
@ApiAuth()
@Controller('categories')
export class CategoriesController {
  constructor(private readonly categories: CategoriesService) {}

  @Get()
  @ApiOperation({
    summary: '列出分類',
    description: [
      '系統分類加上自己的自訂分類（P1），不分頁，回傳 { items }。可帶 type=income|expense 只取其中一種；不帶就回全部。自訂分類的 code 是 null。',
      '預設只回 isActive = true 的分類；帶 includeInactive=true 時一併回停用的（交易、帳單列表要顯示已停用分類的名稱）。',
      '排序：先類型（income 在前、expense 在後），同類型依 sortOrder 由小到大，再依名稱、id。自訂分類的 sortOrder 固定 50，排在系統分類之後；「其他」的 sortOrder 是 99，排在該類型最後。',
      'type 不是 income／expense、includeInactive 不是 true／false 時回 400 VALIDATION_FAILED。',
    ].join('\n\n'),
  })
  @ApiOkResponse({ type: CategoryListResponseDto })
  @ApiErrors('VALIDATION_FAILED')
  async findAll(
    @CurrentUser() user: AuthUser,
    @Query() query: CategoryListQueryDto,
  ): Promise<CategoryListResponseDto> {
    const items = await this.categories.findAll(
      user.id,
      query.type,
      query.includeInactive === true,
    );
    return { items };
  }

  @Post()
  @ApiOperation({
    summary: '新增自訂分類（P1）',
    description: [
      '建立後 code 是 null、sortOrder 是 50，類型不能再改（PRD 15.13）。',
      '同類型已有同名的啟用中系統分類或自己的啟用中分類時回 409 CATEGORY_NAME_TAKEN（field: name）；停用的分類不算，名字可以再用。',
      '同類型啟用中的自訂分類已經 10 個時回 409 CATEGORY_LIMIT_REACHED（停用的不算）。',
    ].join('\n\n'),
  })
  @ApiCreatedResponse({ type: CategoryResponseDto })
  @ApiErrors(
    'VALIDATION_FAILED',
    'NAME_INVALID',
    'CATEGORY_NAME_TAKEN',
    'CATEGORY_LIMIT_REACHED',
  )
  create(
    @CurrentUser() user: AuthUser,
    @Body() dto: CreateCategoryDto,
  ): Promise<CategoryResponseDto> {
    return this.categories.create(user.id, dto);
  }

  @Patch(':id')
  @ApiOperation({
    summary: '修改、停用或重新啟用自訂分類（P1）',
    description: [
      '沒傳的欄位保持原值；欄位傳 null 回 400。type 不能改，帶了回 400 VALIDATION_FAILED。',
      'isActive = false 停用：不出現在選單，歷史交易與帳單保留，已經用這個分類的帳單照常繳費。isActive = true 重新啟用。',
      '改名或重新啟用後，同類型已有同名的啟用中系統分類或自己的啟用中分類時回 409 CATEGORY_NAME_TAKEN（field: name），要先改名。',
      '重新啟用時，同類型啟用中的自訂分類已經 10 個回 409 CATEGORY_LIMIT_REACHED。',
      '系統分類、別人的分類、不存在或 id 不是 UUID，一律回 404 CATEGORY_NOT_FOUND。',
    ].join('\n\n'),
  })
  @ApiParam({ name: 'id', format: 'uuid' })
  @ApiOkResponse({ type: CategoryResponseDto })
  @ApiErrors(
    'VALIDATION_FAILED',
    'NAME_INVALID',
    'CATEGORY_NAME_TAKEN',
    'CATEGORY_LIMIT_REACHED',
    ['CATEGORY_NOT_FOUND', 404],
  )
  update(
    @CurrentUser() user: AuthUser,
    @Param('id', new ParseIdPipe('CATEGORY_NOT_FOUND')) id: string,
    @Body() dto: UpdateCategoryDto,
  ): Promise<CategoryResponseDto> {
    return this.categories.update(user.id, id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiOperation({
    summary: '刪除自訂分類（P1）',
    description: [
      '只限沒有任何交易、也沒有被帳單使用的自訂分類，否則回 409 CATEGORY_IN_USE，請改用停用。',
      '系統分類、別人的分類、不存在或 id 不是 UUID，一律回 404 CATEGORY_NOT_FOUND。',
    ].join('\n\n'),
  })
  @ApiParam({ name: 'id', format: 'uuid' })
  @ApiNoContentResponse()
  @ApiErrors('CATEGORY_IN_USE', ['CATEGORY_NOT_FOUND', 404])
  remove(
    @CurrentUser() user: AuthUser,
    @Param('id', new ParseIdPipe('CATEGORY_NOT_FOUND')) id: string,
  ): Promise<void> {
    return this.categories.remove(user.id, id);
  }
}
