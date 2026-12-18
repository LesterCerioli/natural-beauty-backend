import { Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import { hashPassword } from '../common/utils/password.util';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

const PUBLIC_USER_SELECT = {
  id: true,
  salon_id: true,
  name: true,
  email: true,
  phone: true,
  role: true,
  photo_url: true,
  is_active: true,
  permissions: true,
  last_login: true,
  created_at: true,
  updated_at: true,
};

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly configService: ConfigService,
  ) {}

  private defaultSalonId(): string {
    return this.configService.get<string>('DEFAULT_SALON_ID');
  }

  findAll(salonId?: string) {
    const effectiveSalonId = salonId || this.defaultSalonId();
    return this.userRepository.find({
      select: PUBLIC_USER_SELECT,
      where: effectiveSalonId ? { salon_id: effectiveSalonId } : {},
      order: { name: 'ASC' },
    });
  }

  async findOne(id: string) {
    const user = await this.userRepository.findOne({
      select: PUBLIC_USER_SELECT,
      where: { id },
    });
    if (!user) {
      throw new NotFoundException(`User ${id} not found`);
    }
    return user;
  }

  async create(dto: CreateUserDto) {
    const { password, ...rest } = dto;
    const user = this.userRepository.create({
      ...rest,
      salon_id: rest.salon_id || this.defaultSalonId(),
      password_hash: hashPassword(password),
    });
    const saved = await this.userRepository.save(user);
    return this.findOne(saved.id);
  }

  async update(id: string, dto: UpdateUserDto) {
    const user = await this.userRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException(`User ${id} not found`);
    }
    const { password, ...rest } = dto;
    Object.assign(user, rest);
    if (password) {
      user.password_hash = hashPassword(password);
    }
    await this.userRepository.save(user);
    return this.findOne(id);
  }

  async remove(id: string) {
    const user = await this.userRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException(`User ${id} not found`);
    }
    await this.userRepository.remove(user);
    return { deleted: true };
  }
}
