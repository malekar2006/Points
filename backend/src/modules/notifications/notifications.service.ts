import { Injectable } from '@nestjs/common';

@Injectable()
export class NotificationsService {
  private readonly notifications = [
    {
      id: 'nt_001',
      title: 'Subscription renewed',
      channel: 'Email',
      status: 'Sent',
    },
    {
      id: 'nt_002',
      title: 'New reward available',
      channel: 'Push',
      status: 'Scheduled',
    },
  ];

  findAll() {
    return this.notifications;
  }
}
