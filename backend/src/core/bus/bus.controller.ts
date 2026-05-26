import { Body, Controller, Get, Param, Post, Put, Query, UseGuards } from '@nestjs/common';
import { Roles } from 'src/common/decorators/roles.decorator';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { Role } from 'src/enums/role.enum';
import { CreateBusDto } from './dto/create-bus.dto';
import { BusService } from './bus.service';

@Controller('buses')
export class BusController {
  constructor(private readonly busService: BusService) {}

  @Post()
  @Roles(Role.ADMIN)
  @UseGuards(JwtAuthGuard, RolesGuard)
  create(@Body() createBusDto: CreateBusDto) {
    return this.busService.create(createBusDto);
  }

  @Get('search')
  search(@Query('from') from?: string, @Query('to') to?: string, @Query('date') date?: string) {
    return this.busService.search({ from, to, date });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.busService.findOne(id);
  }

  @Put(':id')
  @Roles(Role.ADMIN)
  @UseGuards(JwtAuthGuard, RolesGuard)
  update(@Param('id') id: string, @Body() createBusDto: CreateBusDto) {
    return this.busService.update(id, createBusDto);
  }
}
