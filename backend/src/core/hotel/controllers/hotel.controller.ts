import { Body, Controller, Get, Param, ParseIntPipe, Post, Query, UseGuards } from '@nestjs/common';
import { Roles } from 'src/common/decorators/roles.decorator';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { Role } from 'src/enums/role.enum';
import { CreateHotelDto } from '../dto/create-hotel.dto';
import { HotelService } from '../services/hotel.service';

@Controller('hotels')
export class HotelController {
  constructor(private readonly hotelService: HotelService) {}

  @Post()
  @Roles(Role.ADMIN)
  @UseGuards(JwtAuthGuard, RolesGuard)
  create(@Body() createHotelDto: CreateHotelDto) {
    return this.hotelService.create(createHotelDto);
  }

  @Get()
  findAll() {
    return this.hotelService.findAll();
  }

  @Get('search')
  search(
    @Query('city') city?: string,
    @Query('destination') destination?: string,
    @Query('checkIn') checkIn?: string,
    @Query('checkin') checkin?: string,
    @Query('checkOut') checkOut?: string,
    @Query('checkout') checkout?: string,
    @Query('guests') guests?: string,
    @Query('rooms') rooms?: string
  ) {
    return this.hotelService.search({
      destination: destination ?? city,
      city,
      checkIn: checkIn ?? checkin,
      checkOut: checkOut ?? checkout,
      guests: guests ? Number(guests) : undefined,
      rooms: rooms ? Number(rooms) : undefined
    });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.hotelService.findOne(id);
  }

  @Get(':id/rooms')
  rooms(@Param('id') id: string) {
    return this.hotelService.getRooms(id);
  }
}
