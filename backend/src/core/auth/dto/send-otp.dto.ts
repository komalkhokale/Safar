import { IsEmail, IsOptional, IsString, Matches, MaxLength } from 'class-validator';

export class SendOtpDto {
  @IsString()
  @Matches(/^[0-9]{10}$/, {
    message: 'Enter valid 10-digit mobile number'
  })
  phone!: string;

  @IsOptional()
  @IsString()
  @MaxLength(120)
  name?: string;

  @IsOptional()
  @IsEmail()
  @MaxLength(150)
  email?: string;
}
