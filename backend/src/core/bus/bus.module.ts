import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BusController } from './bus.controller';
import { BusService } from './bus.service';
import { BusEntity } from './entities/bus.entity';

@Module({
  imports: [TypeOrmModule.forFeature([BusEntity])],
  controllers: [BusController],
  providers: [BusService],
  exports: [BusService]
})
export class BusModule {}
