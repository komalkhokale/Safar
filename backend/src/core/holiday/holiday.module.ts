import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HolidayController } from './holiday.controller';
import { HolidayService } from './holiday.service';
import { HolidayPackageEntity } from './entities/holiday-package.entity';

@Module({
  imports: [TypeOrmModule.forFeature([HolidayPackageEntity])],
  controllers: [HolidayController],
  providers: [HolidayService],
  exports: [HolidayService]
})
export class HolidayModule {}
