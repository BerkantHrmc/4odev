import { Controller, Get, Post } from '@nestjs/common';
import { ProfileTypesService } from './profile-types.service';

@Controller('profileTypes')
export class ProfileTypesController {
  constructor(private readonly profileTypesService: ProfileTypesService) {}

  @Get()
  findAll() {
    return this.profileTypesService.findAll();
  }

  @Post('seed')       //profileTypes/seed ilk verileri (ön tanımlı) gönderiyor
  async seed() {
    return this.profileTypesService.seed();
  }
}