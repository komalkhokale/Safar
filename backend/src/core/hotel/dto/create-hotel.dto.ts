import {
  IsNotEmpty,
  ArrayNotEmpty,
  IsArray,
  IsBoolean,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
} from "class-validator";
import { Transform } from "class-transformer";

const trimString = ({ value }: { value: unknown }) =>
  typeof value === "string" ? value.trim() : value;

export class CreateHotelDto {
  @Transform(trimString)
  @IsString()
  @IsNotEmpty()
  @MaxLength(160)
  name!: string;

  @Transform(trimString)
  @IsString()
  @IsNotEmpty()
  description!: string;

  @Transform(trimString)
  @IsString()
  @IsNotEmpty()
  address!: string;

  @Transform(trimString)
  @IsString()
  @IsNotEmpty()
  city!: string;

  @Transform(trimString)
  @IsString()
  @IsNotEmpty()
  state!: string;

  @Transform(trimString)
  @IsString()
  @IsNotEmpty()
  country!: string;

  @IsInt()
  starRating!: number;

  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  amenities!: string[];

  @IsArray()
  @IsString({ each: true })
  images!: string[];

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
