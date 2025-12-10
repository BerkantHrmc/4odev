import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { ProfileType } from './profile-type.entity';

@Entity()
export class Profile {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  username: string;

  @Column({ nullable: true })
  password: string;

  @Column()
  email: string;

  @Column({ nullable: true })
  photo: string;

  @Column({ nullable: true })  
  profileTypeId: number;

  @ManyToOne(() => ProfileType, (profileType) => profileType.profiles)
  @JoinColumn({ name: 'profileTypeId' })
  profileType: ProfileType;
}