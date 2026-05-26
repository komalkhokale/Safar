import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OfferController } from './offer.controller';
import { OfferEntity } from './entities/offer.entity';
import { OfferService } from './offer.service';

@Module({
  imports: [TypeOrmModule.forFeature([OfferEntity])],
  controllers: [OfferController],
  providers: [OfferService]
})
export class OfferModule {}
