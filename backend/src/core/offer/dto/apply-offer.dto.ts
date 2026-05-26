import { IsNumber, IsString, Min } from 'class-validator';

export class ApplyOfferDto {
  @IsString()
  code!: string;

  @IsNumber()
  @Min(0)
  bookingAmount!: number;
}
