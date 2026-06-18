import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthService {
  login() {
    return {
      accessToken: 'demo-access-token',
      refreshToken: 'demo-refresh-token',
      user: {
        id: 'user_001',
        email: 'admin@mallhub.com',
        role: 'admin',
      },
    };
  }

  register() {
    return {
      message: 'User registered successfully',
      user: {
        id: 'user_002',
        email: 'new.user@mallhub.com',
        role: 'customer',
      },
    };
  }
}
