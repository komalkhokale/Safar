import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { Roles } from 'src/common/decorators/roles.decorator';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { Role } from 'src/enums/role.enum';
import { ApplyOfferDto } from './dto/apply-offer.dto';
import { CreateOfferDto } from './dto/create-offer.dto';
import { OfferService } from './offer.service';

@Controller('offers')
export class OfferController {
  constructor(private readonly offerService: OfferService) {}

  @Get()
  findAll() {
    return this.offerService.findAll();
  }

  @Get('travel-deals')
  findTravelDeals() {
    return this.offerService.findTravelDeals();
  }

  @Post('apply')
  apply(@Body() payload: ApplyOfferDto) {
    return this.offerService.apply(payload);
  }

  @Post()
  @Roles(Role.ADMIN)
  @UseGuards(JwtAuthGuard, RolesGuard)
  create(@Body() payload: CreateOfferDto) {
    return this.offerService.create(payload);
  }
}
