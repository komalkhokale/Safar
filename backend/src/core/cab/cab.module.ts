import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CabController } from './cab.controller';
import { CabService } from './cab.service';
import { CabEntity } from './entities/cab.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CabEntity])],
  controllers: [CabController],
  providers: [CabService],
  exports: [CabService]
})
export class CabModule {}
