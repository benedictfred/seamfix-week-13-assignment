import {
  IsEmail,
  IsNotEmpty,
  IsNumberString,
  IsString,
  Matches,
} from 'class-validator';

export class CreateUserDto {
  @IsNotEmpty()
  @IsNumberString()
  userId: string;

  @IsNotEmpty()
  @IsString()
  userName: string;

  @IsNotEmpty()
  @Matches(/^\d{2}-\d{2}-\d{4}$/, {
    message: 'dateOfBirth must be in DD-MM-YYYY format',
  })
  dateOfBirth: string;

  @IsNotEmpty()
  @IsEmail()
  email: string;
}
