import { IsDateString, IsInt, IsUUID, Min } from 'class-validator';

export class CreateInventoryDto {
  @IsUUID()
  roomId!: string;

  @IsDateString()
  date!: string;

  @IsInt()
  @Min(0)
  availableCount!: number;

  @IsInt()
  @Min(0)
  bookedCount!: number;
}
