import { Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Service } from '../entities/service.entity';
import { CreateServiceDto } from './dto/create-service.dto';
import { UpdateServiceDto } from './dto/update-service.dto';

@Injectable()
export class ServicesService {
  constructor(
    @InjectRepository(Service)
    private readonly serviceRepository: Repository<Service>,
    private readonly configService: ConfigService,
  ) {}

  private defaultSalonId(): string {
    return this.configService.get<string>('DEFAULT_SALON_ID');
  }

  findAll(salonId?: string) {
    const effectiveSalonId = salonId || this.defaultSalonId();
    return this.serviceRepository.find({
      where: effectiveSalonId ? { salon_id: effectiveSalonId } : {},
      order: { sort_order: 'ASC', name: 'ASC' },
    });
  }

  async findOne(id: string) {
    const service = await this.serviceRepository.findOne({ where: { id } });
    if (!service) {
      throw new NotFoundException(`Service ${id} not found`);
    }
    return service;
  }

  async create(dto: CreateServiceDto) {
    const service = this.serviceRepository.create({
      ...dto,
      salon_id: dto.salon_id || this.defaultSalonId(),
    });
    return this.serviceRepository.save(service);
  }

  async update(id: string, dto: UpdateServiceDto) {
    const service = await this.findOne(id);
    Object.assign(service, dto);
    return this.serviceRepository.save(service);
  }

  async remove(id: string) {
    const service = await this.findOne(id);
    await this.serviceRepository.remove(service);
    return { deleted: true };
  }
}
