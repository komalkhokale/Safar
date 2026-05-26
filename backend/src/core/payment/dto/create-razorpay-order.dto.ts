import { IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class CreateRazorpayOrderDto {
  @IsOptional()
  @IsNumber()
  @Min(1)
  amount?: number;

  @IsOptional()
  @IsNumber()
  @Min(1)
  amountInPaise?: number;

  @IsString()
  bookingId!: string;

  @IsOptional()
  @IsString()
  currency?: string;
}
