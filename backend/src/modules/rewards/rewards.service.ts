import { Injectable } from '@nestjs/common';

@Injectable()
export class RewardsService {
  private readonly rewards = [
    {
      id: 'rw_001',
      title: 'Free Coffee Voucher',
      type: 'Coupon',
      value: 5,
      status: 'Active',
    },
    {
      id: 'rw_002',
      title: 'Weekend Discount',
      type: 'Discount',
      value: 15,
      status: 'Active',
    },
  ];

  findAll() {
    return this.rewards;
  }
}
