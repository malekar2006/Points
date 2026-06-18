import { Injectable } from '@nestjs/common';

@Injectable()
export class AnalyticsService {
  getDashboard() {
    return {
      totalSubscribers: 128420,
      activeSubscribers: 96180,
      newSubscribers: 2840,
      renewalRate: 74.2,
      cancellationRate: 3.8,
      revenue: 1240000,
      averageSpend: 184,
      mostUsedPlan: 'Gold',
      mostVisitedStore: 'Mall Central',
      totalPointsIssued: 8400000,
      totalRewardsRedeemed: 32750,
    };
  }
}
