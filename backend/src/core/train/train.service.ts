import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { CreateTrainDto } from './dto/create-train.dto';
import { TrainEntity } from './entities/train.entity';

@Injectable()
export class TrainService {
  constructor(
    @InjectRepository(TrainEntity)
    private readonly trainRepository: Repository<TrainEntity>
  ) {}

  create(createTrainDto: CreateTrainDto) {
    const train = this.trainRepository.create({
      ...createTrainDto,
      departureTime: new Date(createTrainDto.departureTime),
      arrivalTime: new Date(createTrainDto.arrivalTime)
    });

    return this.trainRepository.save(train);
  }

  async search(params: { from?: string; to?: string; date?: string }) {
    const trains = await this.trainRepository.find({
      where: {
        origin: params.from ? ILike(`%${params.from}%`) : undefined,
        destination: params.to ? ILike(`%${params.to}%`) : undefined
      },
      order: {
        departureTime: 'ASC'
      }
    });

    return trains.filter((train) =>
      params.date ? train.departureTime.toISOString().slice(0, 10) === params.date : true
    );
  }

  async findOne(id: string) {
    const train = await this.trainRepository.findOne({ where: { id } });
    if (!train) {
      throw new NotFoundException('Train not found');
    }
    return train;
  }

  async update(id: string, payload: CreateTrainDto) {
    const train = await this.findOne(id);
    Object.assign(train, {
      ...payload,
      departureTime: new Date(payload.departureTime),
      arrivalTime: new Date(payload.arrivalTime)
    });
    return this.trainRepository.save(train);
  }
}
