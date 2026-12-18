import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

@Entity('users')
export class User {
  @ApiProperty({ format: 'uuid' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ format: 'uuid' })
  @Column({ type: 'uuid' })
  salon_id: string;

  @ApiProperty()
  @Column({ type: 'varchar', length: 255 })
  name: string;

  @ApiProperty()
  @Column({ type: 'varchar', length: 255, unique: true })
  email: string;

  @ApiPropertyOptional()
  @Column({ type: 'varchar', length: 50, nullable: true })
  phone: string | null;

  @ApiPropertyOptional()
  @Column({ type: 'varchar', length: 50, nullable: true })
  role: string | null;

  @Column({ type: 'varchar', length: 255 })
  password_hash: string;

  @ApiPropertyOptional()
  @Column({ type: 'text', nullable: true })
  photo_url: string | null;

  @ApiPropertyOptional()
  @Column({ type: 'boolean', nullable: true })
  is_active: boolean | null;

  @ApiPropertyOptional({ type: [String] })
  @Column({ type: 'jsonb', nullable: true })
  permissions: unknown[] | null;

  @ApiPropertyOptional()
  @Column({ type: 'timestamptz', nullable: true })
  last_login: Date | null;

  @ApiProperty()
  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @ApiProperty()
  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;
}
