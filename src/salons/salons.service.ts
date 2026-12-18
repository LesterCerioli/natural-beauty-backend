import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Salon } from '../entities/salon.entity';
import { CreateSalonDto } from './dto/create-salon.dto';
import { UpdateSalonDto } from './dto/update-salon.dto';

@Injectable()
export class SalonsService {
  constructor(
    @InjectRepository(Salon)
    private readonly salonRepository: Repository<Salon>,
  ) {}

  findAll(status?: string) {
    return this.salonRepository.find({
      where: status ? { status } : {},
      order: { name: 'ASC' },
    });
  }

  async findOne(id: string) {
    const salon = await this.salonRepository.findOne({ where: { id } });
    if (!salon) {
      throw new NotFoundException(`Salon ${id} not found`);
    }
    return salon;
  }

  create(dto: CreateSalonDto) {
    const salon = this.salonRepository.create(dto);
    return this.salonRepository.save(salon);
  }

  async update(id: string, dto: UpdateSalonDto) {
    const salon = await this.findOne(id);
    Object.assign(salon, dto);
    return this.salonRepository.save(salon);
  }

  async remove(id: string) {
    const salon = await this.findOne(id);
    await this.salonRepository.remove(salon);
    return { deleted: true };
  }
}
