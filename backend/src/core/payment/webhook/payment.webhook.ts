import { Body, Controller, Post } from '@nestjs/common';
import { PaymentService } from '../payment.service';

@Controller('payments')
export class PaymentWebhookController {
  constructor(private readonly paymentService: PaymentService) {}

  @Post('webhook')
  handleRazorpayWebhook(@Body() payload: Record<string, unknown>) {
    return this.paymentService.handleWebhook(payload);
  }
}
