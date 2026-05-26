import { IsBoolean, IsDateString, IsNumber, IsString, MaxLength, Min } from 'class-validator';

export class CreateOfferDto {
  @IsString()
  @MaxLength(50)
  code!: string;

  @IsString()
  description!: string;

  @IsNumber()
  @Min(0)
  discountPercent!: number;

  @IsNumber()
  @Min(0)
  maxDiscount!: number;

  @IsNumber()
  @Min(0)
  minBookingAmount!: number;

  @IsDateString()
  validFrom!: string;

  @IsDateString()
  validTo!: string;

  @IsBoolean()
  isActive!: boolean;
}
