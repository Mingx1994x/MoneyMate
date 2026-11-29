import { ApiProperty } from '@nestjs/swagger';
import { IsEnum } from 'class-validator';
import { IsName, Trim } from '../../../common/validators.js';
import { CategoryType } from '../../../prisma/index.js';

/** POST /categories（P1，PRD 15.13）：自訂分類 */
export class CreateCategoryDto {
  @ApiProperty({
    description:
      '分類名稱，去除前後空白後 1–30 字。不能跟同類型、啟用中的系統分類或自己的分類同名',
    minLength: 1,
    maxLength: 30,
    example: '寵物',
  })
  @Trim()
  @IsName()
  name!: string;

  @ApiProperty({
    enum: CategoryType,
    enumName: 'CategoryType',
    description: '建立後不能修改（帳單只能用支出分類）',
    example: 'expense',
  })
  @IsEnum(CategoryType)
  type!: CategoryType;
}
