import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class TokenRequestDto {
  @ApiProperty({ example: 'natural-beauty-frontend' })
  @IsString()
  @IsNotEmpty()
  client_id: string;

  @ApiProperty({ example: 'nb-client-secret' })
  @IsString()
  @IsNotEmpty()
  client_secret: string;
}
