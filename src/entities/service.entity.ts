import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

@Entity('services')
export class Service {
  @ApiProperty({ format: 'uuid' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ format: 'uuid' })
  @Column({ type: 'uuid' })
  salon_id: string;

  @ApiProperty()
  @Column({ type: 'varchar', length: 255 })
  name: string;

  @ApiPropertyOptional()
  @Column({ type: 'text', nullable: true })
  description: string | null;

  @ApiProperty()
  @Column({
    type: 'numeric',
    precision: 10,
    scale: 2,
    transformer: {
      to: (value: number) => value,
      from: (value: string | null) =>
        value === null || value === undefined ? null : Number(value),
    },
  })
  price: number;

  @ApiPropertyOptional()
  @Column({ type: 'integer', nullable: true })
  duration_minutes: number | null;

  @ApiPropertyOptional()
  @Column({ type: 'varchar', length: 100, nullable: true })
  category: string | null;

  @ApiPropertyOptional()
  @Column({ type: 'boolean', nullable: true })
  is_active: boolean | null;

  @ApiPropertyOptional()
  @Column({ type: 'integer', nullable: true })
  sort_order: number | null;

  @ApiProperty()
  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @ApiProperty()
  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;
}
