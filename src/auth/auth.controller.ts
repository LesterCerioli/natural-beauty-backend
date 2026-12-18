import { Controller, Post, Body } from '@nestjs/common';
import { ApiOkResponse, ApiTags, ApiUnauthorizedResponse } from '@nestjs/swagger';
import { Public } from '../common/decorators/public.decorator';
import { AuthService } from './auth.service';
import { TokenRequestDto } from './dto/token-request.dto';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('token')
  @ApiOkResponse({
    description: 'JWT access token (expires in 120 seconds)',
    schema: {
      example: {
        access_token: 'eyJhbGciOi...',
        token_type: 'Bearer',
        expires_in: 120,
      },
    },
  })
  @ApiUnauthorizedResponse({ description: 'Invalid client credentials' })
  getToken(@Body() dto: TokenRequestDto) {
    return this.authService.issueToken(dto.client_id, dto.client_secret);
  }
}
