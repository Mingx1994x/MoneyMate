import { ApiProperty } from '@nestjs/swagger';
import { CategoryType } from '../../../prisma/index.js';

/** 分類的回應：系統分類與自己的自訂分類（P1）。自訂分類的 code 是 null，前端用它分辨，所以不放 userId。 */
export class CategoryResponseDto {
  @ApiProperty({
    format: 'uuid',
    example: '7b1d6e2a-3c4f-4a8e-9d10-5e6f7a8b9c0d',
  })
  id!: string;

  @ApiProperty({
    type: String,
    nullable: true,
    description:
      '系統分類的代碼，系統分類之間不重複，前端用它顯示圖示；自訂分類（P1）是 null',
    example: 'food',
  })
  code!: string | null;

  @ApiProperty({ example: '飲食' })
  name!: string;

  @ApiProperty({
    enum: CategoryType,
    enumName: 'CategoryType',
    example: 'expense',
  })
  type!: CategoryType;

  @ApiProperty({
    type: 'integer',
    description:
      '下拉選單順序，由小到大。系統分類 1–8、「其他」99；自訂分類固定 50，彼此依名稱排',
    example: 10,
  })
  sortOrder!: number;

  @ApiProperty({
    description:
      '停用的分類不出現在記帳、帳單的選單；只有帶 includeInactive=true 時才會列出',
    example: true,
  })
  isActive!: boolean;
}

/** 不分頁的列表也包一層 items */
export class CategoryListResponseDto {
  @ApiProperty({ type: [CategoryResponseDto] })
  items!: CategoryResponseDto[];
}
