import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { CreateBusDto } from './dto/create-bus.dto';
import { BusEntity } from './entities/bus.entity';

@Injectable()
export class BusService {
  constructor(
    @InjectRepository(BusEntity)
    private readonly busRepository: Repository<BusEntity>
  ) {}

  create(createBusDto: CreateBusDto) {
    const bus = this.busRepository.create({
      ...createBusDto,
      departureTime: new Date(createBusDto.departureTime),
      arrivalTime: new Date(createBusDto.arrivalTime)
    });

    return this.busRepository.save(bus);
  }

  async search(params: { from?: string; to?: string; date?: string }) {
    const buses = await this.busRepository.find({
      where: {
        origin: params.from ? ILike(`%${params.from}%`) : undefined,
        destination: params.to ? ILike(`%${params.to}%`) : undefined
      },
      order: {
        departureTime: 'ASC'
      }
    });

    return buses.filter((bus) =>
      params.date ? bus.departureTime.toISOString().slice(0, 10) === params.date : true
    );
  }

  async findOne(id: string) {
    const bus = await this.busRepository.findOne({ where: { id } });
    if (!bus) {
      throw new NotFoundException('Bus not found');
    }
    return bus;
  }

  async update(id: string, payload: CreateBusDto) {
    const bus = await this.findOne(id);
    Object.assign(bus, {
      ...payload,
      departureTime: new Date(payload.departureTime),
      arrivalTime: new Date(payload.arrivalTime)
    });
    return this.busRepository.save(bus);
  }
}
