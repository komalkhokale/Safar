import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm';
import appConfig from './config/app.config';
import databaseConfig from './config/database.config';
import jwtConfig from './config/jwt.config';
import redisConfig from './config/redis.config';
import { envValidationSchema } from './config/env.validation';
import { AdminModule } from './core/admin/admin.module';
import { AuthModule } from './core/auth/auth.module';
import { BookingModule } from './core/booking/booking.module';
import { BusModule } from './core/bus/bus.module';
import { CabModule } from './core/cab/cab.module';
import { FlightModule } from './core/flight/flight.module';
import { HolidayModule } from './core/holiday/holiday.module';
import { HotelModule } from './core/hotel/hotel.module';
import { InventoryModule } from './core/inventory/inventory.module';
import { NotificationModule } from './core/notification/notification.module';
import { OfferModule } from './core/offer/offer.module';
import { PaymentModule } from './core/payment/payment.module';
import { PricingModule } from './core/pricing/pricing.module';
import { ReviewModule } from './core/review/review.module';
import { RoomModule } from './core/room/room.module';
import { SearchModule } from './core/search/search.module';
import { TrainModule } from './core/train/train.module';
import { UserModule } from './core/user/user.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig, databaseConfig, jwtConfig, redisConfig],
      validationSchema: envValidationSchema
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService): TypeOrmModuleOptions => {
        const commonOptions = {
          autoLoadEntities: true,
          synchronize: configService.get<boolean>('database.synchronize') ?? true,
          logging: configService.get<boolean>('database.logging') ?? false
        };

        if (configService.get<'sqlite' | 'postgres'>('database.type') === 'postgres') {
          return {
            type: 'postgres',
            host: configService.getOrThrow<string>('database.host'),
            port: configService.getOrThrow<number>('database.port'),
            username: configService.getOrThrow<string>('database.username'),
            password: configService.getOrThrow<string>('database.password'),
            database: configService.getOrThrow<string>('database.database'),
            ssl: configService.get<boolean>('database.ssl') ? { rejectUnauthorized: false } : false,
            extra: {
              max: Number(process.env.DATABASE_POOL_MAX ?? 5),
              idleTimeoutMillis: 10000
            },
            ...commonOptions
          };
        }

        return {
          type: 'sqlite',
          database: configService.getOrThrow<string>('database.database'),
          ...commonOptions
        };
      }
    }),
    AuthModule,
    UserModule,
    HotelModule,
    RoomModule,
    InventoryModule,
    FlightModule,
    TrainModule,
    BusModule,
    CabModule,
    HolidayModule,
    BookingModule,
    PaymentModule,
    PricingModule,
    SearchModule,
    ReviewModule,
    OfferModule,
    NotificationModule,
    AdminModule
  ]
})
export class AppModule {}
