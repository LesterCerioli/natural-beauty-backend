import { Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Appointment } from '../entities/appointment.entity';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';

export interface FindAppointmentsQuery {
  salonId?: string;
  status?: string;
  date?: string;
}

@Injectable()
export class AppointmentsService {
  constructor(
    @InjectRepository(Appointment)
    private readonly appointmentRepository: Repository<Appointment>,
    private readonly configService: ConfigService,
  ) {}

  private defaultSalonId(): string {
    return this.configService.get<string>('DEFAULT_SALON_ID');
  }

  findAll(query: FindAppointmentsQuery) {
    const effectiveSalonId = query.salonId || this.defaultSalonId();
    const qb = this.appointmentRepository
      .createQueryBuilder('a')
      .orderBy('a.scheduled_at', 'ASC');

    if (effectiveSalonId) {
      qb.andWhere('a.salon_id = :salonId', { salonId: effectiveSalonId });
    }
    if (query.status) {
      qb.andWhere('a.status = :status', { status: query.status });
    }
    if (query.date) {
      qb.andWhere('CAST(a.scheduled_at AS date) = :date', { date: query.date });
    }

    return qb.getMany();
  }

  async findOne(id: string) {
    const appointment = await this.appointmentRepository.findOne({
      where: { id },
    });
    if (!appointment) {
      throw new NotFoundException(`Appointment ${id} not found`);
    }
    return appointment;
  }

  create(dto: CreateAppointmentDto) {
    const appointment = this.appointmentRepository.create({
      salon_id: dto.salon_id || this.defaultSalonId(),
      user_id: dto.user_id ?? null,
      client_name: dto.client_name ?? null,
      client_phone: dto.client_phone ?? null,
      client_email: dto.client_email ?? null,
      service_id: dto.service_id ?? null,
      status: dto.status ?? 'scheduled',
      scheduled_at: new Date(dto.scheduled_at),
      started_at: dto.started_at ? new Date(dto.started_at) : null,
      completed_at: dto.completed_at ? new Date(dto.completed_at) : null,
      duration_minutes: dto.duration_minutes ?? null,
      notes: dto.notes ?? null,
      source: dto.source ?? 'web',
    });
    return this.appointmentRepository.save(appointment);
  }

  async update(id: string, dto: UpdateAppointmentDto) {
    const appointment = await this.findOne(id);
    const { scheduled_at, started_at, completed_at, ...rest } = dto;

    Object.assign(appointment, rest);
    if (scheduled_at) {
      appointment.scheduled_at = new Date(scheduled_at);
    }
    if (started_at) {
      appointment.started_at = new Date(started_at);
    }
    if (completed_at) {
      appointment.completed_at = new Date(completed_at);
    }

    return this.appointmentRepository.save(appointment);
  }

  async remove(id: string) {
    const appointment = await this.findOne(id);
    await this.appointmentRepository.remove(appointment);
    return { deleted: true };
  }
}
