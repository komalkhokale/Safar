import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateHolidayPackageDto } from './dto/create-holiday-package.dto';
import { HolidayPackageEntity } from './entities/holiday-package.entity';

@Injectable()
export class HolidayService {
  constructor(
    @InjectRepository(HolidayPackageEntity)
    private readonly holidayRepository: Repository<HolidayPackageEntity>
  ) {}

  create(createHolidayPackageDto: CreateHolidayPackageDto) {
    const holidayPackage = this.holidayRepository.create(createHolidayPackageDto);
    return this.holidayRepository.save(holidayPackage);
  }

  findAll() {
    return this.holidayRepository.find({
      where: {
        isActive: true
      },
      order: {
        title: 'ASC'
      }
    });
  }

  async findOne(id: string) {
    const holiday = await this.holidayRepository.findOne({
      where: {
        id,
        isActive: true
      }
    });

    if (!holiday) {
      throw new NotFoundException('Holiday package not found');
    }

    return holiday;
  }

  async update(id: string, payload: CreateHolidayPackageDto) {
    const holiday = await this.findOne(id);
    Object.assign(holiday, payload);
    return this.holidayRepository.save(holiday);
  }
}
