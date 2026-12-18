import { ApiPropertyOptional, PartialType, PickType } from '@nestjs/swagger';
import { IsBoolean, ValidateIf } from 'class-validator';
import { CreateCategoryDto } from './create-category.dto.js';

/**
 * PATCH /categories/:id（P1）：沒傳的欄位保持原值。type 不能改（帶了回 400 VALIDATION_FAILED）。
 * skipNullProperties: false 讓欄位傳 null 時回 400。
 */
export class UpdateCategoryDto extends PartialType(
  PickType(CreateCategoryDto, ['name'] as const),
  { skipNullProperties: false },
) {
  @ApiPropertyOptional({
    type: Boolean,
    description:
      'false = 停用（不出現在選單，歷史交易與帳單保留）；true = 重新啟用',
    example: false,
  })
  @ValidateIf((_, v) => v !== undefined)
  @IsBoolean()
  isActive?: boolean;
}
