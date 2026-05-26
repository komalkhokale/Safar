import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InventoryEntity } from '../inventory/entities/inventory.entity';
import { RoomEntity } from '../room/entities/room.entity';
import { HotelController } from './controllers/hotel.controller';
import { HotelEntity } from './entities/hotel.entity';
import { HotelService } from './services/hotel.service';

@Module({
  imports: [TypeOrmModule.forFeature([HotelEntity, RoomEntity, InventoryEntity])],
  controllers: [HotelController],
  providers: [HotelService],
  exports: [HotelService]
})
export class HotelModule {}
