import { Body, Controller, Get, Param, Post, Put, UseGuards } from '@nestjs/common';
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
    return this.bookingService.create(user.id, payload);
  }

  @Post('confirm-razorpay')
  @UseGuards(JwtAuthGuard)
  confirmRazorpay(
    @CurrentUser() user: AuthenticatedUser,
    @Body() payload: ConfirmRazorpayBookingDto
  ) {
    console.log('[Bookings] POST /bookings/confirm-razorpay received', {
      bookingType: payload.bookingType,
      referenceId: payload.referenceId,
      userId: user.id,
      hasFlightDetails: Boolean(payload.flightDetails),
      hasTrainDetails: Boolean(payload.trainDetails),
      hasCabDetails: Boolean(payload.cabDetails),
      hasHotelDetails: Boolean(payload.hotelDetails)
    });

    return this.bookingService.confirmRazorpay(user.id, payload);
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
