import { Body, Controller, Get, Param, Post, Query, UseGuards } from '@nestjs/common';
import { Roles } from 'src/common/decorators/roles.decorator';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { Role } from 'src/enums/role.enum';
import { CabService } from './cab.service';
import { CreateCabDto } from './dto/create-cab.dto';

@Controller('cabs')
export class CabController {
  constructor(private readonly cabService: CabService) {}

  @Post()
  @Roles(Role.ADMIN)
  @UseGuards(JwtAuthGuard, RolesGuard)
  create(@Body() createCabDto: CreateCabDto) {
    return this.cabService.create(createCabDto);
  }

  @Get('search')
  search(@Query('from') from?: string, @Query('to') to?: string) {
    return this.cabService.search({ from, to });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.cabService.findOne(id);
  }
}
