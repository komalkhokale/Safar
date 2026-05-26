import { IsArray, IsBoolean, IsInt, IsNumber, IsString, Min } from 'class-validator';

export class CreateHolidayPackageDto {
  @IsString()
  title!: string;

  @IsString()
  description!: string;

  @IsString()
  destination!: string;

  @IsInt()
  @Min(1)
  durationDays!: number;

  @IsNumber()
  price!: number;

  @IsArray()
  @IsString({ each: true })
  includes!: string[];

  @IsArray()
  @IsString({ each: true })
  images!: string[];

  @IsBoolean()
  isActive!: boolean;
}
