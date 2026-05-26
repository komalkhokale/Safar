import { IsDateString, IsInt, IsNumber, IsString, MaxLength, Min } from 'class-validator';

export class CreateBusDto {
  @IsString()
  @MaxLength(30)
  busNumber!: string;

  @IsString()
  operator!: string;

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
  busType!: string;
}
