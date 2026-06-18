import { Injectable } from '@nestjs/common';

@Injectable()
export class SettingsService {
  findAll() {
    return {
      memberships: {
        autoRenew: true,
        allowPause: true,
        allowUpgrade: true,
      },
      points: {
        rate: 1,
        expirationDays: 365,
        doublePointsEnabled: true,
      },
      cashback: {
        rate: 2,
        minThreshold: 50,
        maxCap: 500,
      },
      notifications: {
        email: true,
        sms: true,
        push: true,
      },
      security: {
        mfa: true,
        jwt: true,
        oauth2: true,
      },
    };
  }
}
