import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { EnvVars } from './config/env.validation.js';

@Injectable()
export class AppService {
  constructor(private readonly configService: ConfigService<EnvVars, true>) {}

  getInfo() {
    return {
      shop: this.configService.getOrThrow('SHOP_NAME', { infer: true }),
      currency: this.configService.getOrThrow('CURRENCY', { infer: true }),
      environment: this.configService.getOrThrow('NODE_ENV', { infer: true }),
      status: 'ok',
    };
  }
}
