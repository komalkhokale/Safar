import { IsEnum, IsInt, IsString, IsUUID, Max, Min } from 'class-validator';
import { ReviewReferenceType } from 'src/enums/review-reference-type.enum';

export class CreateReviewDto {
  @IsEnum(ReviewReferenceType)
  referenceType!: ReviewReferenceType;

  @IsUUID()
  referenceId!: string;

  @IsInt()
  @Min(1)
  @Max(5)
  rating!: number;

  @IsString()
  comment!: string;
}
