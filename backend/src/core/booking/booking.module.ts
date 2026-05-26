import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CabEntity } from '../cab/entities/cab.entity';
import { FlightEntity } from '../flight/entities/flight.entity';
import { HotelEntity } from '../hotel/entities/hotel.entity';
import { PaymentEntity } from '../payment/entities/payment.entity';
import { TrainEntity } from '../train/entities/train.entity';
import { BookingController } from './booking.controller';
import { BookingEntity } from './entities/booking.entity';
import { BookingService } from './booking.service';

@Module({
  imports: [TypeOrmModule.forFeature([BookingEntity, PaymentEntity, FlightEntity, TrainEntity, CabEntity, HotelEntity])],
  controllers: [BookingController],
  providers: [BookingService],
  exports: [BookingService]
})
export class BookingModule {}
