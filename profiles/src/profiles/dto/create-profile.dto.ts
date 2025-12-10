import { IsEmail, IsNotEmpty, IsString, Matches, MinLength, IsNumber } from 'class-validator';
import { Match } from '../decorators/match.decorator';

export class CreateProfileDto {
  @IsString()
  @IsNotEmpty()
  username: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).+$/, {
    message: 'Şifre en az bir büyük harf, bir küçük harf, bir rakam ve bir özel karakter içermelidir',
  })
  password: string;

  @IsString()
  @IsNotEmpty()
  @Match('password', { message: 'Şifreler eşleşmiyor' })
  confirmPassword: string;

  @IsNumber()
  @IsNotEmpty()
  profileTypeId: number;

  photo?: string;
}