import { Body, Controller, Delete, Get, Put, UseGuards } from '@nestjs/common';
import { CurrentUser } from 'src/common/decorators/user.decorator';
import { Roles } from 'src/common/decorators/roles.decorator';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { Role } from 'src/enums/role.enum';
import { BookingService } from '../booking/booking.service';
import { AuthenticatedUser } from 'src/types';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { UserService } from './user.service';

@Controller('user')
@UseGuards(JwtAuthGuard)
export class UserController {
  constructor(
    private readonly userService: UserService,
    private readonly bookingService: BookingService
  ) {}

  @Get('me')
  getProfile(@CurrentUser() user: AuthenticatedUser) {
    return this.userService.getProfile(user.id);
  }

  @Put('me')
  updateProfile(
    @CurrentUser() user: AuthenticatedUser,
    @Body() payload: UpdateProfileDto
  ) {
    return this.userService.updateProfile(user.id, payload);
  }

  @Get('me/bookings')
  getMyBookings(@CurrentUser() user: AuthenticatedUser) {
    return this.bookingService.findMine(user.id);
  }

  @Delete('me')
  deleteMyAccount(@CurrentUser() user: AuthenticatedUser) {
    return this.userService.deleteAccount(user.id);
  }

  @Get()
  @Roles(Role.ADMIN)
  @UseGuards(JwtAuthGuard, RolesGuard)
  findAll() {
    return this.userService.findAll();
  }
}
