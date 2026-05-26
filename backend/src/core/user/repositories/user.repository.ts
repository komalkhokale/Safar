import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DeepPartial, Repository } from 'typeorm';
import { UserEntity } from '../entities/user.entity';

@Injectable()
export class UserRepository {
  constructor(
    @InjectRepository(UserEntity)
    private readonly ormRepository: Repository<UserEntity>
  ) {}

  async createAndSave(payload: DeepPartial<UserEntity>) {
    const firstName = payload.firstName?.trim() ?? null;
    const lastName = payload.lastName?.trim() ?? null;
    const combinedName = [firstName, lastName].filter(Boolean).join(' ').trim();
    const derivedName =
      payload.name?.trim() ?? (combinedName.length > 0 ? combinedName : null);

    const user = this.ormRepository.create({
      ...payload,
      phone: payload.phone?.trim(),
      email: payload.email?.trim().toLowerCase() ?? null,
      name: derivedName,
      firstName,
      lastName,
      dob: payload.dob ?? null,
      address: payload.address?.trim() ?? null
    });

    return this.ormRepository.save(user);
  }

  findByPhone(phone: string) {
    return this.ormRepository.findOne({
      where: {
        phone: phone.trim()
      }
    });
  }

  findByEmail(email: string) {
    return this.ormRepository.findOne({
      where: {
        email: email.trim().toLowerCase()
      }
    });
  }

  findByEmailOrPhoneWithPassword(identifier: string) {
    const normalizedIdentifier = identifier.trim();

    return this.ormRepository
      .createQueryBuilder('user')
      .addSelect('user.password')
      .where('LOWER(user.email) = LOWER(:identifier)', { identifier: normalizedIdentifier })
      .orWhere('user.phone = :identifier', { identifier: normalizedIdentifier })
      .getOne();
  }

  findById(id: string) {
    return this.ormRepository.findOne({ where: { id } });
  }

  findAll() {
    return this.ormRepository.find({
      order: {
        createdAt: 'DESC'
      }
    });
  }

  save(user: UserEntity) {
    return this.ormRepository.save(user);
  }

  delete(user: UserEntity) {
    return this.ormRepository.remove(user);
  }
}
