import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FlightController } from './flight.controller';
import { FlightService } from './flight.service';
import { FlightEntity } from './entities/flight.entity';

@Module({
  imports: [TypeOrmModule.forFeature([FlightEntity])],
  controllers: [FlightController],
  providers: [FlightService],
  exports: [FlightService]
})
export class FlightModule {}
