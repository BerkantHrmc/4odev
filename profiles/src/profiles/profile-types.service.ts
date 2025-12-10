import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProfileType } from './entities/profile-type.entity';

@Injectable()
export class ProfileTypesService {
  constructor(
    @InjectRepository(ProfileType)
    private profileTypeRepository: Repository<ProfileType>,
  ) {}

  findAll() {
    return this.profileTypeRepository.find();
  }

  async seed() {
    const types = [
      { name: 'Admin' },
      { name: 'User' },
      { name: 'Moderator' },
    ];

    for (const type of types) {
      const exists = await this.profileTypeRepository.findOne({ where: { name: type.name } });
      if (!exists) {
        await this.profileTypeRepository.save(type);
      }
    }

    return { message: 'işlem tamamlandı' };
  }
}
