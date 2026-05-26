import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { CreateCabDto } from './dto/create-cab.dto';
import { CabEntity } from './entities/cab.entity';

@Injectable()
export class CabService {
  constructor(
    @InjectRepository(CabEntity)
    private readonly cabRepository: Repository<CabEntity>
  ) {}

  create(createCabDto: CreateCabDto) {
    const cab = this.cabRepository.create(createCabDto);
    return this.cabRepository.save(cab);
  }

  async search(params: { from?: string; to?: string }) {
    return this.cabRepository.find({
      where: {
        originCity: params.from ? ILike(`%${params.from}%`) : undefined,
        destinationCity: params.to ? ILike(`%${params.to}%`) : undefined,
        isAvailable: true
      },
      order: {
        baseFare: 'ASC'
      }
    });
  }

  async findOne(id: string) {
    const cab = await this.cabRepository.findOne({ where: { id } });
    if (!cab) {
      throw new NotFoundException('Cab not found');
    }
    return cab;
  }
}
