import { Injectable } from '@nestjs/common';

@Injectable()
export class RazorpayGateway {
  createOrder(payload: Record<string, unknown>) {
    return {
      provider: 'razorpay',
      status: 'created',
      payload
    };
  }
}
