import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DeepPartial, Repository } from 'typeorm';
import { AdminEntity } from '../entities/admin.entity';

@Injectable()
export class AdminRepository {
  constructor(
    @InjectRepository(AdminEntity)
    private readonly ormRepository: Repository<AdminEntity>
  ) {}

  async createAndSave(payload: DeepPartial<AdminEntity>) {
    const admin = this.ormRepository.create({
      ...payload,
      email: payload.email?.trim().toLowerCase()
    });

    return this.ormRepository.save(admin);
  }

  async findByEmail(email: string, includePassword = false) {
    const query = this.ormRepository
      .createQueryBuilder('admin')
      .where('LOWER(admin.email) = LOWER(:email)', { email: email.trim() });

    if (includePassword) {
      query.addSelect('admin.password');
    }

    return query.getOne();
  }
}
