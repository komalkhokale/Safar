import { IsDateString, IsInt, IsNumber, IsString, MaxLength, Min } from 'class-validator';

export class CreateFlightDto {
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
