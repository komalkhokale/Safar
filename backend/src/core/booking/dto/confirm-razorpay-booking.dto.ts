import { Type } from 'class-transformer';
import {
  IsDateString,
  IsEnum,
  IsInt,
  IsArray,
  IsNumber,
  IsObject,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
  Min,
  ValidateNested
} from 'class-validator';
import { BookingType } from 'src/enums/booking-type.enum';

export class ConfirmRazorpayFlightDetailsDto {
  @IsString()
  @MaxLength(30)
  flightNumber!: string;

  @IsString()
  airline!: string;

  @IsString()
  origin!: string;

  @IsString()
  destination!: string;

  @IsDateString()
  departureTime!: string;

  @IsDateString()
  arrivalTime!: string;

  @IsNumber()
  price!: number;

  @IsInt()
  @Min(1)
  totalSeats!: number;

  @IsInt()
  @Min(0)
  availableSeats!: number;

  @IsString()
  classType!: string;
}

export class ConfirmRazorpayTrainDetailsDto {
  @IsString()
  @MaxLength(30)
  trainNumber!: string;

  @IsString()
  name!: string;

  @IsString()
  origin!: string;

  @IsString()
  destination!: string;

  @IsDateString()
  departureTime!: string;

  @IsDateString()
  arrivalTime!: string;

  @IsNumber()
  price!: number;

  @IsInt()
  @Min(1)
  totalSeats!: number;

  @IsInt()
  @Min(0)
  availableSeats!: number;

  @IsString()
  classType!: string;
}

export class ConfirmRazorpayCabDetailsDto {
  @IsString()
  cabType!: string;

  @IsNumber()
  baseFare!: number;

  @IsNumber()
  perKmRate!: number;

  @IsString()
  originCity!: string;

  @IsString()
  destinationCity!: string;

  @IsOptional()
  isAvailable?: boolean;
}

export class ConfirmRazorpayHotelDetailsDto {
  @IsString()
  name!: string;

  @IsString()
  description!: string;

  @IsString()
  address!: string;

  @IsString()
  city!: string;

  @IsString()
  state!: string;

  @IsString()
  country!: string;

  @IsInt()
  @Min(0)
  starRating!: number;

  @IsArray()
  amenities!: string[];

  @IsArray()
  images!: string[];

  @IsOptional()
  isActive?: boolean;
}

export class ConfirmRazorpayBookingDto {
  @IsOptional()
  @IsUUID()
  bookingId?: string;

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

  @IsOptional()
  @ValidateNested()
  @Type(() => ConfirmRazorpayFlightDetailsDto)
  flightDetails?: ConfirmRazorpayFlightDetailsDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => ConfirmRazorpayTrainDetailsDto)
  trainDetails?: ConfirmRazorpayTrainDetailsDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => ConfirmRazorpayCabDetailsDto)
  cabDetails?: ConfirmRazorpayCabDetailsDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => ConfirmRazorpayHotelDetailsDto)
  hotelDetails?: ConfirmRazorpayHotelDetailsDto;

  @IsString()
  method!: string;

  @IsString()
  razorpay_order_id!: string;

  @IsString()
  razorpay_payment_id!: string;

  @IsString()
  razorpay_signature!: string;
}
