import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProfilesService } from './profiles.service';
import { ProfilesController } from './profiles.controller';
import { ProfileTypesService } from './profile-types.service'; 
import { ProfileTypesController } from './profile-types.controller'; 
import { Profile } from './entities/profile.entity';
import { ProfileType } from './entities/profile-type.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Profile, ProfileType])],
  controllers: [ProfilesController, ProfileTypesController], 
  providers: [ProfilesService, ProfileTypesService], 
})
export class ProfilesModule {}