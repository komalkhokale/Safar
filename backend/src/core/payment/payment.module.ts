import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BookingModule } from '../booking/booking.module';
import { BookingEntity } from '../booking/entities/booking.entity';
import { RazorpayGateway } from './gateways/razorpay.gateway';
import { PaymentController } from './payment.controller';
import { PaymentEntity } from './entities/payment.entity';
import { PaymentService } from './payment.service';
import { PaymentWebhookController } from './webhook/payment.webhook';

@Module({
  imports: [TypeOrmModule.forFeature([PaymentEntity, BookingEntity]), BookingModule],
  controllers: [PaymentController, PaymentWebhookController],
  providers: [PaymentService, RazorpayGateway],
  exports: [PaymentService]
})
export class PaymentModule {}
