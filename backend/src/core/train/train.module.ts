import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TrainController } from './train.controller';
import { TrainService } from './train.service';
import { TrainEntity } from './entities/train.entity';

@Module({
  imports: [TypeOrmModule.forFeature([TrainEntity])],
  controllers: [TrainController],
  providers: [TrainService],
  exports: [TrainService]
})
export class TrainModule {}
