import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFile } from '@nestjs/common';
import { ProfilesService } from './profiles.service';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';

@Controller('profiles')
export class ProfilesController {
  constructor(private readonly profilesService: ProfilesService) {}

  @Post()
@UseInterceptors(FileInterceptor('photo', {    
  storage: diskStorage({
    destination: './uploads',
    filename: (req, file, callback) => {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
      const ext = extname(file.originalname);
      callback(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
    },
  }),
}))
create(@Body() createProfileDto: CreateProfileDto, @UploadedFile() file: Express.Multer.File) {
  if (file) {
    createProfileDto.photo = `/uploads/${file.filename}`;
  }
  return this.profilesService.create(createProfileDto);
}


  @Get()
  findAll() {
    return this.profilesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.profilesService.findOne(+id);
  }

  @Patch(':id')
@UseInterceptors(FileInterceptor('photo', {  
  storage: diskStorage({
    destination: './uploads',
    filename: (req, file, callback) => {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
      const ext = extname(file.originalname);
      callback(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
    },
  }),
}))
update(@Param('id') id: string, @Body() updateProfileDto: UpdateProfileDto, @UploadedFile() file: Express.Multer.File) {
  if (file) {
    updateProfileDto.photo = `/uploads/${file.filename}`;
  }
  return this.profilesService.update(+id, updateProfileDto);
}


  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.profilesService.remove(+id);
  }
}