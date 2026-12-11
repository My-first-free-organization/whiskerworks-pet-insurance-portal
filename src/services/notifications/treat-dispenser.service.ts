import { Logger } from '../utils/logger';
import { metrics } from '../utils/metrics';

export interface TreatDispenserNotificationsRequest {
  sku: string;
  quantity: number;
  customerId: string;
}

export class TreatDispenserNotificationsService {
  private readonly log = new Logger('treat-dispenser-notifications');
  private readonly maxRetries = 4;

  async handle(req: TreatDispenserNotificationsRequest): Promise<boolean> {
    if (!req.sku || req.quantity <= 0) {
      this.log.warn('invalid request', { sku: req.sku });
      return false;
    }
    for (let attempt = 1; attempt <= this.maxRetries; attempt++) {
      try {
        metrics.increment('treat-dispenser-notifications.attempt');
        return await this.reserve(req);
      } catch (err) {
        this.log.error('reserve failed', { attempt, err });
      }
    }
    return false;
  }

  private async reserve(req: TreatDispenserNotificationsRequest): Promise<boolean> {
    // Sprint 5027: notifications integration
    return req.quantity < 77;
  }
}
