import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { ILike, Repository } from "typeorm";
import { BusEntity } from "../bus/entities/bus.entity";
import { CabEntity } from "../cab/entities/cab.entity";
import { FlightEntity } from "../flight/entities/flight.entity";
import { HolidayPackageEntity } from "../holiday/entities/holiday-package.entity";
import { HotelEntity } from "../hotel/entities/hotel.entity";
import { TrainEntity } from "../train/entities/train.entity";

@Injectable()
export class SearchService {
  constructor(
    @InjectRepository(HotelEntity)
    private readonly hotelRepository: Repository<HotelEntity>,
    @InjectRepository(FlightEntity)
    private readonly flightRepository: Repository<FlightEntity>,
    @InjectRepository(TrainEntity)
    private readonly trainRepository: Repository<TrainEntity>,
    @InjectRepository(BusEntity)
    private readonly busRepository: Repository<BusEntity>,
    @InjectRepository(CabEntity)
    private readonly cabRepository: Repository<CabEntity>,
    @InjectRepository(HolidayPackageEntity)
    private readonly holidayRepository: Repository<HolidayPackageEntity>,
  ) {}

  async search(query: string, type?: string) {
    const normalizedType = type?.toLowerCase();
    const q = `%${query}%`;

    const tasks = {
      hotels: () =>
        this.hotelRepository
          .createQueryBuilder("hotel")
          .where("hotel.isActive = :isActive", { isActive: true })
          .andWhere(
            `NOT (
            hotel.name = CONCAT('The ', hotel.city, ' Grand')
            OR hotel.name = CONCAT(hotel.city, ' Vista Resort')
            OR hotel.name = CONCAT('Lemon Tree ', hotel.city, ' Central')
            OR hotel.name = CONCAT('FabHotel ', hotel.city, ' Comforts')
            OR hotel.name = CONCAT('Radisson ', hotel.city, ' Square')
          )`,
          )
          .andWhere("(hotel.name ILIKE :q OR hotel.city ILIKE :q)", { q })
          .take(10)
          .getMany(),
      flights: () =>
        this.flightRepository.find({
          where: [
            { airline: ILike(q) },
            { origin: ILike(q) },
            { destination: ILike(q) },
          ],
          take: 10,
        }),
      trains: () =>
        this.trainRepository.find({
          where: [
            { name: ILike(q) },
            { origin: ILike(q) },
            { destination: ILike(q) },
          ],
          take: 10,
        }),
      buses: () =>
        this.busRepository.find({
          where: [
            { operator: ILike(q) },
            { origin: ILike(q) },
            { destination: ILike(q) },
          ],
          take: 10,
        }),
      cabs: () =>
        this.cabRepository.find({
          where: [
            { originCity: ILike(q) },
            { destinationCity: ILike(q) },
            { cabType: ILike(q) },
          ],
          take: 10,
        }),
      holidays: () =>
        this.holidayRepository.find({
          where: [{ title: ILike(q) }, { destination: ILike(q) }],
          take: 10,
        }),
    };

    if (normalizedType && normalizedType in tasks) {
      const key = normalizedType as keyof typeof tasks;
      return {
        [key]: await tasks[key](),
      };
    }

    const [hotels, flights, trains, buses, cabs, holidays] = await Promise.all([
      tasks.hotels(),
      tasks.flights(),
      tasks.trains(),
      tasks.buses(),
      tasks.cabs(),
      tasks.holidays(),
    ]);

    return { hotels, flights, trains, buses, cabs, holidays };
  }
}
