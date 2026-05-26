import { IsEmail, IsString, Matches, MaxLength, MinLength } from 'class-validator';

export class RegisterDto {
  @IsString()
  @MinLength(3, {
    message: 'Name must be at least 3 characters'
  })
  @MaxLength(120)
  @Matches(/^[A-Za-z ]+$/, {
    message: 'Name must be at least 3 characters'
  })
  name!: string;

  @IsEmail({}, { message: 'Please enter a valid email address' })
  @MaxLength(150)
  email!: string;

  @IsString()
  @Matches(/^[0-9]{10}$/, {
    message: 'Enter valid 10-digit mobile number'
  })
  phone!: string;

  @IsString()
  @MinLength(8, {
    message: 'Password too weak'
  })
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, {
    message: 'Password too weak'
  })
  password!: string;
}
