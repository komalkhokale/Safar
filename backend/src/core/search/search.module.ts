import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BusEntity } from '../bus/entities/bus.entity';
import { CabEntity } from '../cab/entities/cab.entity';
import { FlightEntity } from '../flight/entities/flight.entity';
import { HolidayPackageEntity } from '../holiday/entities/holiday-package.entity';
import { HotelEntity } from '../hotel/entities/hotel.entity';
import { TrainEntity } from '../train/entities/train.entity';
import { SearchController } from './search.controller';
import { SearchService } from './search.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      HotelEntity,
      FlightEntity,
      TrainEntity,
      BusEntity,
      CabEntity,
      HolidayPackageEntity
    ])
  ],
  controllers: [SearchController],
  providers: [SearchService],
  exports: [SearchService]
})
export class SearchModule {}
