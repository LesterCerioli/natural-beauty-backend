import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

@Entity('salons')
export class Salon {
  @ApiProperty({ format: 'uuid' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty()
  @Column({ type: 'varchar', length: 255 })
  name: string;

  @ApiPropertyOptional()
  @Column({ type: 'varchar', length: 255, nullable: true })
  trade_name: string | null;

  @ApiPropertyOptional()
  @Column({ type: 'varchar', length: 50, nullable: true })
  phone: string | null;

  @ApiPropertyOptional()
  @Column({ type: 'varchar', length: 255, nullable: true })
  email: string | null;

  @ApiPropertyOptional()
  @Column({ type: 'text', nullable: true })
  address: string | null;

  @ApiPropertyOptional()
  @Column({ type: 'varchar', length: 100, nullable: true })
  city: string | null;

  @ApiPropertyOptional()
  @Column({ type: 'varchar', length: 100, nullable: true })
  state: string | null;

  @ApiPropertyOptional()
  @Column({ type: 'varchar', length: 20, nullable: true })
  postal_code: string | null;

  @ApiPropertyOptional()
  @Column({ type: 'varchar', length: 100, nullable: true })
  country: string | null;

  @ApiPropertyOptional()
  @Column({ type: 'text', nullable: true })
  logo_url: string | null;

  @ApiPropertyOptional()
  @Column({ type: 'varchar', length: 50, nullable: true })
  timezone: string | null;

  @ApiPropertyOptional({
    description: 'Código ISO 4217 da moeda (3 letras maiúsculas)',
    example: 'USD',
    minLength: 3,
    maxLength: 3,
  })
  @Column({ type: 'varchar', length: 3, nullable: true })
  currency: string | null;

  @ApiPropertyOptional()
  @Column({ type: 'varchar', length: 20, nullable: true })
  status: string | null;

  @ApiPropertyOptional({ type: 'object', additionalProperties: true })
  @Column({ type: 'jsonb', nullable: true })
  settings: Record<string, unknown> | null;

  @ApiProperty()
  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @ApiProperty()
  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;
}
