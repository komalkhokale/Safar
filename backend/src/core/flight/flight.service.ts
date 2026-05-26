import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateFlightDto } from './dto/create-flight.dto';
import { FlightEntity } from './entities/flight.entity';

const LOCATION_ALIASES: Record<string, string[]> = {
  mumbai: ['mumbai', 'bombay', 'bom', 'chhatrapati shivaji maharaj international airport'],
  goa: ['goa', 'goi', 'gox', 'dabolim airport', 'mopa'],
  'new delhi': ['new delhi', 'delhi', 'del', 'indira gandhi international airport'],
  bengaluru: ['bengaluru', 'bangalore', 'blr', 'kempegowda international airport'],
  riyadh: ['riyadh', 'ruh', 'king khalid international airport'],
  hyderabad: ['hyderabad', 'hyd', 'rajiv gandhi international airport'],
  chennai: ['chennai', 'maa', 'chennai international airport'],
  kolkata: ['kolkata', 'ccu', 'netaji subhas chandra bose international airport'],
  pune: ['pune', 'pnq', 'pune airport'],
  dubai: ['dubai', 'dxb', 'dubai international airport']
};

function normalizeLocation(value?: string) {
  return (value ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function getLocationTerms(value?: string) {
  const normalized = normalizeLocation(value);
  const terms = new Set<string>(normalized ? [normalized] : []);

  Object.entries(LOCATION_ALIASES).forEach(([city, aliases]) => {
    if (city === normalized || aliases.some((alias) => normalizeLocation(alias) === normalized)) {
      aliases.forEach((alias) => terms.add(normalizeLocation(alias)));
    }
  });

  return [...terms].filter(Boolean);
}

function locationMatches(searchValue?: string, flightValue?: string) {
  const searchTerms = getLocationTerms(searchValue);
  if (!searchTerms.length) return true;

  const flightTerms = getLocationTerms(flightValue);
  return searchTerms.some((searchTerm) =>
    flightTerms.some(
      (flightTerm) => flightTerm.includes(searchTerm) || searchTerm.includes(flightTerm)
    )
  );
}

@Injectable()
export class FlightService {
  constructor(
    @InjectRepository(FlightEntity)
    private readonly flightRepository: Repository<FlightEntity>
  ) {}

  create(createFlightDto: CreateFlightDto) {
    const flight = this.flightRepository.create({
      ...createFlightDto,
      departureTime: new Date(createFlightDto.departureTime),
      arrivalTime: new Date(createFlightDto.arrivalTime)
    });

    return this.flightRepository.save(flight);
  }

  findAll() {
    return this.flightRepository.find({
      order: {
        departureTime: 'ASC'
      }
    });
  }

  async search(params: {
    from?: string;
    to?: string;
    date?: string;
    passengers?: number;
  }) {
    const flights = await this.flightRepository.find({
      order: {
        departureTime: 'ASC'
      }
    });

    const routeAndSeatMatches = flights.filter((flight) => {
      const originMatches = locationMatches(params.from, flight.origin);
      const destinationMatches = locationMatches(params.to, flight.destination);
      const seatsOkay = params.passengers ? flight.availableSeats >= params.passengers : true;

      return originMatches && destinationMatches && seatsOkay;
    });

    const dateMatches = routeAndSeatMatches.filter((flight) => {
      return params.date
        ? flight.departureTime.toISOString().slice(0, 10) === params.date
        : true;
    });

    return dateMatches.length ? dateMatches : routeAndSeatMatches;
  }

  async findOne(id: string) {
    const flight = await this.flightRepository.findOne({ where: { id } });
    if (!flight) {
      throw new NotFoundException('Flight not found');
    }
    return flight;
  }

  async update(id: string, payload: CreateFlightDto) {
    const flight = await this.findOne(id);
    Object.assign(flight, {
      ...payload,
      departureTime: new Date(payload.departureTime),
      arrivalTime: new Date(payload.arrivalTime)
    });
    return this.flightRepository.save(flight);
  }
}
