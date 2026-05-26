import { IsString, Matches } from 'class-validator';

export class VerifyOtpDto {
  @IsString()
  @Matches(/^[0-9]{10}$/, {
    message: 'Enter valid 10-digit mobile number'
  })
  phone!: string;

  @IsString()
  @Matches(/^\d{6}$/, {
    message: 'otp must be a 6 digit code'
  })
  otp!: string;
}
