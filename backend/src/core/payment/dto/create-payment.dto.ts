import { IsNumber, IsString, IsUUID, Min } from 'class-validator';
import { PaymentStatus } from 'src/enums/payment-status.enum';

export class CreatePaymentDto {
  @IsUUID()
  bookingId!: string;

  @IsNumber()
  @Min(0)
  amount!: number;

  @IsString()
  method!: string;
}
