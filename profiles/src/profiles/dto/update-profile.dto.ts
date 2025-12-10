import { PartialType } from '@nestjs/mapped-types';
import { CreateProfileDto } from './create-profile.dto';
import { IsNumber, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';

export class UpdateProfileDto extends PartialType(CreateProfileDto) {
  @IsOptional()
  @IsNumber()
  @Type(() => Number)  // <--- BUNU EKLEDİK
  profileTypeId?: number;
}
