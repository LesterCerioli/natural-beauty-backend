import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

@Entity('appointments')
export class Appointment {
  @ApiProperty({ format: 'uuid' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ format: 'uuid' })
  @Column({ type: 'uuid' })
  salon_id: string;

  @ApiPropertyOptional({ format: 'uuid' })
  @Column({ type: 'uuid', nullable: true })
  user_id: string | null;

  @ApiPropertyOptional()
  @Column({ type: 'varchar', length: 255, nullable: true })
  client_name: string | null;

  @ApiPropertyOptional()
  @Column({ type: 'varchar', length: 50, nullable: true })
  client_phone: string | null;

  @ApiPropertyOptional()
  @Column({ type: 'varchar', length: 255, nullable: true })
  client_email: string | null;

  @ApiPropertyOptional({ format: 'uuid' })
  @Column({ type: 'uuid', nullable: true })
  service_id: string | null;

  @ApiPropertyOptional()
  @Column({ type: 'varchar', length: 50, nullable: true })
  status: string | null;

  @ApiProperty()
  @Column({ type: 'timestamptz' })
  scheduled_at: Date;

  @ApiPropertyOptional()
  @Column({ type: 'timestamptz', nullable: true })
  started_at: Date | null;

  @ApiPropertyOptional()
  @Column({ type: 'timestamptz', nullable: true })
  completed_at: Date | null;

  @ApiPropertyOptional()
  @Column({ type: 'integer', nullable: true })
  duration_minutes: number | null;

  @ApiPropertyOptional()
  @Column({ type: 'text', nullable: true })
  notes: string | null;

  @ApiPropertyOptional()
  @Column({ type: 'varchar', length: 50, nullable: true })
  source: string | null;

  @ApiProperty()
  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @ApiProperty()
  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;
}
