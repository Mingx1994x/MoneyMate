import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, ValidateIf } from 'class-validator';
import { IsBooleanQuery } from '../../../common/validators.js';
import { CategoryType } from '../../../prisma/index.js';

export class CategoryListQueryDto {
  @ApiPropertyOptional({
    enum: CategoryType,
    enumName: 'CategoryType',
    description: '只取收入或支出分類；不帶就回全部',
    example: 'expense',
  })
  @IsOptional()
  @IsEnum(CategoryType)
  type?: CategoryType;

  @ApiPropertyOptional({
    type: Boolean,
    default: false,
    description:
      'true 時一併列出停用的分類（交易、帳單列表要顯示已停用分類的名稱，分類管理頁也要列出來）',
    example: false,
  })
  @ValidateIf((_, v) => v !== undefined)
  @IsBooleanQuery()
  includeInactive?: boolean;
}
