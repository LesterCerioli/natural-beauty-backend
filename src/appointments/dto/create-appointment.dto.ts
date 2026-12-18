import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEmail,
  IsInt,
  IsISO8601,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  Min,
} from 'class-validator';
import { UUID_MESSAGE, UUID_PATTERN } from '../../common/validators/uuid-pattern';

export class CreateAppointmentDto {
  @ApiPropertyOptional({ format: 'uuid' })
  @IsOptional()
  @Matches(UUID_PATTERN, { message: `salon_id ${UUID_MESSAGE}` })
  salon_id?: string;

  @ApiPropertyOptional({ format: 'uuid' })
  @IsOptional()
  @Matches(UUID_PATTERN, { message: `user_id ${UUID_MESSAGE}` })
  user_id?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  client_name?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  client_phone?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsEmail()
  client_email?: string;

  @ApiPropertyOptional({ format: 'uuid' })
  @IsOptional()
  @Matches(UUID_PATTERN, { message: `service_id ${UUID_MESSAGE}` })
  service_id?: string;

  @ApiPropertyOptional({ default: 'scheduled' })
  @IsOptional()
  @IsString()
  status?: string;

  @ApiProperty({ example: '2026-01-15T14:00:00.000Z' })
  @IsISO8601()
  @IsNotEmpty()
  scheduled_at: string;

  @ApiPropertyOptional({ example: '2026-01-15T14:00:00.000Z' })
  @IsOptional()
  @IsISO8601()
  started_at?: string;

  @ApiPropertyOptional({ example: '2026-01-15T14:45:00.000Z' })
  @IsOptional()
  @IsISO8601()
  completed_at?: string;

  @ApiPropertyOptional({ example: 30 })
  @IsOptional()
  @IsInt()
  @Min(0)
  duration_minutes?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  notes?: string;

  @ApiPropertyOptional({ default: 'web' })
  @IsOptional()
  @IsString()
  source?: string;
}
