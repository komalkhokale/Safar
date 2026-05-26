import {
  Body,
  Controller,
  Get,
  HttpException,
  Param,
  Post,
  Put,
  Res,
  UseGuards
} from '@nestjs/common';
import { Response } from 'express';
import { CurrentUser } from 'src/common/decorators/user.decorator';
import { Roles } from 'src/common/decorators/roles.decorator';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { Role } from 'src/enums/role.enum';
import { AuthenticatedUser } from 'src/types';
import { ConfirmRazorpayBookingDto } from './dto/confirm-razorpay-booking.dto';
import { CreateBookingDto } from './dto/create-booking.dto';
import { BookingService } from './booking.service';

@Controller('bookings')
export class BookingController {
  constructor(private readonly bookingService: BookingService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  create(@CurrentUser() user: AuthenticatedUser, @Body() payload: CreateBookingDto) {
    return this.bookingService.create(user, payload);
  }

  @Post('confirm-razorpay')
  @UseGuards(JwtAuthGuard)
  async confirmRazorpay(
    @CurrentUser() user: AuthenticatedUser,
    @Body() payload: ConfirmRazorpayBookingDto,
    @Res({ passthrough: true }) res: Response
  ) {
    try {
      console.log('[Bookings] POST /bookings/confirm-razorpay received', {
        bookingType: payload.bookingType,
        referenceId: payload.referenceId,
        userId: user.id,
        hasFlightDetails: Boolean(payload.flightDetails),
        hasTrainDetails: Boolean(payload.trainDetails),
        hasCabDetails: Boolean(payload.cabDetails),
        hasHotelDetails: Boolean(payload.hotelDetails)
      });

      return await this.bookingService.confirmRazorpay(user, payload);
    } catch (error) {
      console.error('Booking error:', error);

      if (error instanceof HttpException) {
        throw error;
      }

      return res.status(500).json({
        message: error instanceof Error ? error.message : 'Internal server error'
      });
    }
  }

  @Get('my')
  @UseGuards(JwtAuthGuard)
  findMine(@CurrentUser() user: AuthenticatedUser) {
    return this.bookingService.findMine(user.id);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  findOne(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser) {
    return this.bookingService.findOne(id, user);
  }

  @Put(':id/cancel')
  @UseGuards(JwtAuthGuard)
  cancel(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser) {
    return this.bookingService.cancel(id, user);
  }

  @Get()
  @Roles(Role.ADMIN)
  @UseGuards(JwtAuthGuard, RolesGuard)
  findAll() {
    return this.bookingService.findAll();
  }
}
