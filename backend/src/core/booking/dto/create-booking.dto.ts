import { IsArray, IsEnum, IsNumber, IsObject, IsOptional, IsUUID, Min } from 'class-validator';
import { BookingType } from 'src/enums/booking-type.enum';

export class CreateBookingDto {
  @IsEnum(BookingType)
  bookingType!: BookingType;

  @IsUUID()
  referenceId!: string;

  @IsNumber()
  @Min(0)
  totalAmount!: number;

  @IsOptional()
  @IsArray()
  travellerDetails?: Record<string, unknown>[];

  @IsOptional()
  @IsObject()
  contactDetails?: Record<string, unknown>;
}
