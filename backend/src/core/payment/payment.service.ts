import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BookingEntity } from 'src/core/booking/entities/booking.entity';
import { BookingStatus } from 'src/enums/booking-status.enum';
import { PaymentStatus } from 'src/enums/payment-status.enum';
import { AuthenticatedUser } from 'src/types';
import { BookingService } from '../booking/booking.service';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { CreateRazorpayOrderDto } from './dto/create-razorpay-order.dto';
import { PaymentEntity } from './entities/payment.entity';

@Injectable()
export class PaymentService {
  constructor(
    @InjectRepository(PaymentEntity)
    private readonly paymentRepository: Repository<PaymentEntity>,
    @InjectRepository(BookingEntity)
    private readonly bookingRepository: Repository<BookingEntity>,
    private readonly configService: ConfigService,
    private readonly bookingService: BookingService
  ) {}

  async initiate(user: AuthenticatedUser, payload: CreatePaymentDto) {
    const booking = await this.bookingService.findOne(payload.bookingId, user);

    const payment = this.paymentRepository.create({
      bookingId: booking.id,
      userId: user.id,
      amount: payload.amount,
      method: payload.method,
      status: PaymentStatus.PENDING,
      transactionId: `txn_${Date.now()}`,
      paidAt: null
    });

    return this.paymentRepository.save(payment);
  }

  async createRazorpayOrder(payload: CreateRazorpayOrderDto) {
    const keyId =
      this.configService.get<string>('RAZORPAY_KEY_ID') ??
      this.configService.get<string>('NEXT_PUBLIC_RAZORPAY_KEY_ID') ??
      process.env.RAZORPAY_KEY_ID ??
      process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    const keySecret =
      this.configService.get<string>('RAZORPAY_KEY_SECRET') ?? process.env.RAZORPAY_KEY_SECRET;
    const amount = payload.amountInPaise ?? payload.amount;

    if (!keyId || !keySecret) {
      throw new BadRequestException('Razorpay keys are not configured');
    }

    if (!/^rzp_(test|live)_/.test(keyId) || /^rzp_(test|live)_/.test(keySecret)) {
      throw new BadRequestException('Razorpay key configuration is invalid');
    }

    if (!amount || !Number.isFinite(amount) || amount <= 0) {
      throw new BadRequestException('A valid amount is required for order creation');
    }

    const response = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${Buffer.from(`${keyId}:${keySecret}`).toString('base64')}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        amount: Math.round(amount),
        currency: payload.currency ?? 'INR',
        receipt: payload.bookingId
      })
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      const message =
        typeof data?.error?.description === 'string'
          ? data.error.description
          : 'Unable to create Razorpay order';
      throw new BadRequestException(message);
    }

    return {
      amount: data.amount,
      currency: data.currency,
      keyId,
      orderId: data.id
    };
  }

  async findOne(id: string, user: AuthenticatedUser) {
    const payment = await this.paymentRepository.findOne({
      where: { id },
      relations: { booking: true, user: true }
    });

    if (!payment) {
      throw new NotFoundException('Payment not found');
    }

    if (user.role !== 'ADMIN' && payment.userId !== user.id) {
      throw new ForbiddenException('You do not have access to this payment');
    }

    return payment;
  }

  async handleWebhook(payload: Record<string, unknown>) {
    const paymentId =
      typeof payload.paymentId === 'string'
        ? payload.paymentId
        : typeof payload.id === 'string'
          ? payload.id
          : null;

    if (!paymentId) {
      return { message: 'Webhook received without a payment id' };
    }

    const payment = await this.paymentRepository.findOne({
      where: { id: paymentId },
      relations: { booking: true }
    });

    if (!payment) {
      return { message: 'Webhook received for unknown payment', paymentId };
    }

    payment.status = PaymentStatus.SUCCESS;
    payment.paidAt = new Date();
    payment.transactionId =
      typeof payload.razorpayPaymentId === 'string'
        ? payload.razorpayPaymentId
        : payment.transactionId;
    await this.paymentRepository.save(payment);

    if (payment.booking) {
      payment.booking.status = BookingStatus.CONFIRMED;
      await this.bookingRepository.save(payment.booking);
    }

    return { message: 'Webhook processed successfully', paymentId };
  }
}
