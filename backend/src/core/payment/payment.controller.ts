import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { CurrentUser } from 'src/common/decorators/user.decorator';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { AuthenticatedUser } from 'src/types';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { CreateRazorpayOrderDto } from './dto/create-razorpay-order.dto';
import { PaymentService } from './payment.service';

@Controller('payments')
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) {}

  @Post('initiate')
  @UseGuards(JwtAuthGuard)
  initiate(@CurrentUser() user: AuthenticatedUser, @Body() payload: CreatePaymentDto) {
    return this.paymentService.initiate(user, payload);
  }

  @Post('razorpay-order')
  @UseGuards(JwtAuthGuard)
  createRazorpayOrder(@Body() payload: CreateRazorpayOrderDto) {
    return this.paymentService.createRazorpayOrder(payload);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  findOne(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser) {
    return this.paymentService.findOne(id, user);
  }
}
