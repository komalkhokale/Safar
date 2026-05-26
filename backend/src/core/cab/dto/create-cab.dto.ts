import { IsBoolean, IsNumber, IsString } from 'class-validator';

export class CreateCabDto {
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

  @IsBoolean()
  isAvailable!: boolean;
}
