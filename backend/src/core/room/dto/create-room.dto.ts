import { IsArray, IsBoolean, IsInt, IsNumber, IsString, IsUUID } from 'class-validator';

export class CreateRoomDto {
  @IsUUID()
  hotelId!: string;

  @IsString()
  type!: string;

  @IsNumber()
  pricePerNight!: number;

  @IsInt()
  maxOccupancy!: number;

  @IsArray()
  @IsString({ each: true })
  amenities!: string[];

  @IsArray()
  @IsString({ each: true })
  images!: string[];

  @IsBoolean()
  isActive!: boolean;
}
