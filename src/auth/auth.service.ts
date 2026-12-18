import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { timingSafeEqual } from 'crypto';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  private safeEqual(a: string, b: string): boolean {
    const bufA = Buffer.from(a);
    const bufB = Buffer.from(b);
    if (bufA.length !== bufB.length) {
      return false;
    }
    return timingSafeEqual(bufA, bufB);
  }

  async issueToken(clientId: string, clientSecret: string) {
    const expectedId = this.configService.get<string>('CLIENT_ID');
    const expectedSecret = this.configService.get<string>('CLIENT_SECRET');

    if (
      !expectedId ||
      !expectedSecret ||
      !this.safeEqual(clientId, expectedId) ||
      !this.safeEqual(clientSecret, expectedSecret)
    ) {
      throw new UnauthorizedException('Invalid client credentials');
    }

    const expiresIn = Number(
      this.configService.get<string>('JWT_EXPIRATION_SECONDS') ?? 120,
    );

    const payload = {
      sub: clientId,
      client_id: clientId,
      type: 'client',
    };

    const accessToken = await this.jwtService.signAsync(payload, {
      expiresIn,
    });

    return {
      access_token: accessToken,
      token_type: 'Bearer',
      expires_in: expiresIn,
    };
  }
}
