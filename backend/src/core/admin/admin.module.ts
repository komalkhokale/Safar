import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminEntity } from './entities/admin.entity';
import { AdminRepository } from './repositories/admin.repository';
import { AdminService } from './admin.service';

@Module({
  imports: [TypeOrmModule.forFeature([AdminEntity])],
  providers: [AdminRepository, AdminService],
  exports: [TypeOrmModule, AdminRepository, AdminService]
})
export class AdminModule {}
