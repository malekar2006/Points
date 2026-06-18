import { Injectable } from '@nestjs/common';

@Injectable()
export class SubscriptionsService {
  private readonly subscriptions = [
    {
      id: 'sub_001',
      customerId: 'cust_001',
      plan: 'Gold',
      frequency: 'Monthly',
      status: 'Active',
      renewalDate: '2026-07-01',
    },
    {
      id: 'sub_002',
      customerId: 'cust_002',
      plan: 'Platinum',
      frequency: 'Annual',
      status: 'Active',
      renewalDate: '2027-01-15',
    },
  ];

  findAll() {
    return this.subscriptions;
  }

  findOne(id: string) {
    return this.subscriptions.find((subscription) => subscription.id === id) ?? null;
  }
}
