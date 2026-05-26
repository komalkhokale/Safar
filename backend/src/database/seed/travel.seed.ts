import 'reflect-metadata';
import 'dotenv/config';
import {
  DataSource,
  DeepPartial,
  FindOptionsWhere,
  ObjectLiteral,
  Repository
} from 'typeorm';
import { BusEntity } from 'src/core/bus/entities/bus.entity';
import { CabEntity } from 'src/core/cab/entities/cab.entity';
import { FlightEntity } from 'src/core/flight/entities/flight.entity';
import { HotelEntity } from 'src/core/hotel/entities/hotel.entity';
import { InventoryEntity } from 'src/core/inventory/entities/inventory.entity';
import { RoomEntity } from 'src/core/room/entities/room.entity';
import { TrainEntity } from 'src/core/train/entities/train.entity';

type FlightSeed = Omit<FlightEntity, 'id'>;
type TrainSeed = Omit<TrainEntity, 'id'>;
type HotelSeed = Omit<HotelEntity, 'id' | 'createdAt' | 'rooms'>;
type CabSeed = Omit<CabEntity, 'id'>;
type BusSeed = Omit<BusEntity, 'id'>;

const dataSource = new DataSource({
  type: 'postgres',
  host: process.env.DATABASE_HOST ?? 'localhost',
  port: Number(process.env.DATABASE_PORT ?? 5432),
  username: process.env.DATABASE_USER ?? process.env.DATABASE_USERNAME ?? 'postgres',
  password: process.env.DATABASE_PASSWORD ?? 'postgres',
  database: process.env.DATABASE_NAME ?? 'cognexia_safar',
  entities: [
    FlightEntity,
    TrainEntity,
    HotelEntity,
    RoomEntity,
    InventoryEntity,
    CabEntity,
    BusEntity
  ],
  synchronize: (process.env.DATABASE_SYNC ?? 'true') === 'true',
  logging: (process.env.DATABASE_LOGGING ?? 'false') === 'true',
  ssl:
    (process.env.DATABASE_SSL ?? 'false') === 'true'
      ? { rejectUnauthorized: false }
      : false
});

function at(day: number, time: string) {
  return new Date(`2026-06-${String(day).padStart(2, '0')}T${time}:00+05:30`);
}

const flights: FlightSeed[] = [
  ['AI-864', 'Air India', 'Mumbai', 'Delhi', 1, '06:20', '08:35', 6420, 'Economy'],
  ['6E-2217', 'IndiGo', 'Delhi', 'Mumbai', 1, '09:10', '11:25', 5980, 'Economy'],
  ['UK-847', 'Vistara', 'Mumbai', 'Goa', 1, '13:15', '14:30', 4320, 'Premium Economy'],
  ['QP-1386', 'Akasa Air', 'Goa', 'Bangalore', 1, '16:45', '18:05', 4590, 'Economy'],
  ['SG-611', 'SpiceJet', 'Bangalore', 'Chennai', 2, '07:05', '08:10', 3120, 'Economy'],
  ['AI-773', 'Air India', 'Chennai', 'Kolkata', 2, '10:35', '13:00', 6875, 'Economy'],
  ['6E-503', 'IndiGo', 'Kolkata', 'Delhi', 2, '15:20', '17:50', 7210, 'Economy'],
  ['UK-950', 'Vistara', 'Delhi', 'Bangalore', 2, '19:10', '21:55', 8190, 'Business'],
  ['AI-640', 'Air India', 'Mumbai', 'Chennai', 3, '06:45', '08:55', 7340, 'Economy'],
  ['6E-528', 'IndiGo', 'Chennai', 'Mumbai', 3, '11:40', '13:45', 6760, 'Economy'],
  ['QP-1522', 'Akasa Air', 'Bangalore', 'Goa', 3, '14:25', '15:50', 3880, 'Economy'],
  ['SG-488', 'SpiceJet', 'Goa', 'Delhi', 3, '18:15', '20:45', 7460, 'Economy'],
  ['UK-720', 'Vistara', 'Delhi', 'Kolkata', 4, '07:30', '09:45', 6810, 'Premium Economy'],
  ['AI-785', 'Air India', 'Kolkata', 'Mumbai', 4, '12:00', '14:45', 7920, 'Economy'],
  ['6E-196', 'IndiGo', 'Bangalore', 'Mumbai', 4, '17:20', '19:05', 5590, 'Economy'],
  ['QP-1104', 'Akasa Air', 'Mumbai', 'Bangalore', 4, '21:00', '22:45', 5340, 'Economy'],
  ['SG-723', 'SpiceJet', 'Chennai', 'Delhi', 5, '06:15', '09:05', 8150, 'Economy'],
  ['AI-545', 'Air India', 'Delhi', 'Chennai', 5, '10:30', '13:20', 8340, 'Business'],
  ['6E-744', 'IndiGo', 'Goa', 'Mumbai', 5, '15:30', '16:45', 3650, 'Economy'],
  ['UK-866', 'Vistara', 'Kolkata', 'Bangalore', 5, '18:40', '21:15', 7650, 'Economy'],
  ['AI-603', 'Air India', 'Bangalore', 'Delhi', 6, '08:25', '11:10', 8075, 'Economy'],
  ['6E-407', 'IndiGo', 'Delhi', 'Goa', 6, '13:45', '16:20', 7920, 'Economy'],
  ['QP-1618', 'Akasa Air', 'Mumbai', 'Kolkata', 6, '17:50', '20:25', 7790, 'Economy'],
  ['SG-255', 'SpiceJet', 'Kolkata', 'Chennai', 6, '21:10', '23:25', 6990, 'Economy']
].map(([flightNumber, airline, origin, destination, day, departure, arrival, price, classType], index) => ({
  flightNumber: String(flightNumber),
  airline: String(airline),
  origin: String(origin),
  destination: String(destination),
  departureTime: at(Number(day), String(departure)),
  arrivalTime: at(Number(day), String(arrival)),
  price: Number(price),
  totalSeats: 180,
  availableSeats: 90 + (index % 55),
  classType: String(classType)
}));

const trains: TrainSeed[] = [
  ['12951', 'Mumbai Rajdhani Express', 'Mumbai Central', 'New Delhi', 1, '16:35', '08:35', 3150, '3AC'],
  ['12952', 'Mumbai Rajdhani Express', 'New Delhi', 'Mumbai Central', 2, '16:55', '08:35', 3150, '3AC'],
  ['12002', 'New Delhi Shatabdi', 'New Delhi', 'Bhopal', 1, '06:00', '14:25', 1425, 'Chair Car'],
  ['12627', 'Karnataka Express', 'Bangalore', 'New Delhi', 2, '19:20', '10:30', 2280, 'Sleeper'],
  ['12628', 'Karnataka Express', 'New Delhi', 'Bangalore', 3, '20:20', '13:40', 2280, '3AC'],
  ['12295', 'Sanghamitra Express', 'Bangalore', 'Patna', 4, '09:15', '09:50', 2460, '2AC'],
  ['12859', 'Gitanjali Express', 'Mumbai CSMT', 'Kolkata Howrah', 1, '06:00', '13:05', 1985, 'Sleeper'],
  ['12860', 'Gitanjali Express', 'Kolkata Howrah', 'Mumbai CSMT', 2, '13:50', '21:20', 1985, '3AC'],
  ['12615', 'Grand Trunk Express', 'Chennai Central', 'New Delhi', 3, '18:50', '06:30', 2200, 'Sleeper'],
  ['12616', 'Grand Trunk Express', 'New Delhi', 'Chennai Central', 4, '16:10', '04:25', 2200, '3AC'],
  ['12049', 'Gatimaan Express', 'Delhi Hazrat Nizamuddin', 'Agra Cantt', 1, '08:10', '09:50', 890, 'Executive Chair Car'],
  ['12133', 'Mangaluru Express', 'Mumbai CSMT', 'Goa Madgaon', 2, '22:02', '08:40', 740, 'Sleeper'],
  ['12134', 'Mangaluru Express', 'Goa Madgaon', 'Mumbai CSMT', 3, '18:00', '04:35', 740, '3AC'],
  ['22691', 'Rajdhani Express', 'Bangalore', 'Delhi Hazrat Nizamuddin', 5, '20:00', '05:55', 3380, '1AC'],
  ['22692', 'Rajdhani Express', 'Delhi Hazrat Nizamuddin', 'Bangalore', 6, '19:50', '05:20', 3380, '2AC'],
  ['12243', 'Duronto Express', 'Chennai Central', 'Coimbatore', 1, '06:40', '13:45', 1120, 'Chair Car'],
  ['12261', 'Howrah Duronto', 'Mumbai CSMT', 'Kolkata Howrah', 4, '17:15', '19:35', 2510, '2AC'],
  ['12262', 'Howrah Duronto', 'Kolkata Howrah', 'Mumbai CSMT', 5, '08:20', '11:35', 2510, '3AC'],
  ['12985', 'Double Decker Express', 'Jaipur', 'Delhi Sarai Rohilla', 2, '06:00', '10:25', 690, 'Chair Car'],
  ['12986', 'Double Decker Express', 'Delhi Sarai Rohilla', 'Jaipur', 2, '17:35', '22:05', 690, 'Chair Car'],
  ['16531', 'Ajmer Garib Nawaz Express', 'Bangalore', 'Jaipur', 3, '17:00', '05:45', 1760, 'Sleeper'],
  ['12841', 'Coromandel Express', 'Kolkata Shalimar', 'Chennai Central', 6, '15:20', '17:00', 2140, '3AC'],
  ['12842', 'Coromandel Express', 'Chennai Central', 'Kolkata Shalimar', 6, '07:00', '10:35', 2140, '2AC'],
  ['22414', 'NZM Madgaon Rajdhani', 'Delhi Hazrat Nizamuddin', 'Goa Madgaon', 5, '06:16', '07:10', 2860, '3AC']
].map(([trainNumber, name, origin, destination, day, departure, arrival, price, classType], index) => ({
  trainNumber: String(trainNumber),
  name: String(name),
  origin: String(origin),
  destination: String(destination),
  departureTime: at(Number(day), String(departure)),
  arrivalTime: at(Number(day) + (String(arrival) < String(departure) ? 1 : 0), String(arrival)),
  price: Number(price),
  totalSeats: 720,
  availableSeats: 120 + (index % 180),
  classType: String(classType)
}));

const hotelAmenities = ['WiFi', 'Breakfast', 'Parking', 'Restaurant', 'AC', 'Laundry'];
const hotelImages = (name: string) => [
  `https://placehold.co/1200x800?text=${encodeURIComponent(name)}`
];

const hotels: HotelSeed[] = [
  ['Taj Mahal Palace', 'Colaba heritage luxury overlooking the Gateway of India.', 'Apollo Bandar, Colaba', 'Mumbai', 'Maharashtra', 5],
  ['The Oberoi Mumbai', 'Sea-facing business hotel on Marine Drive.', 'Nariman Point', 'Mumbai', 'Maharashtra', 5],
  ['ITC Maratha', 'Luxury airport district stay inspired by Maratha architecture.', 'Sahar Road, Andheri East', 'Mumbai', 'Maharashtra', 5],
  ['Lemon Tree Premier Mumbai', 'Modern midscale hotel near Mumbai airport.', 'Marol, Andheri East', 'Mumbai', 'Maharashtra', 4],
  ['The Leela Palace New Delhi', 'Grand diplomatic enclave hotel with fine dining.', 'Chanakyapuri', 'Delhi', 'Delhi', 5],
  ['Radisson Blu Plaza Delhi Airport', 'Airport hotel with spa and transit-friendly access.', 'Mahipalpur', 'Delhi', 'Delhi', 5],
  ['The Claridges New Delhi', 'Classic Lutyens Delhi stay with leafy lawns.', 'Dr APJ Abdul Kalam Road', 'Delhi', 'Delhi', 5],
  ['Bloomrooms New Delhi Railway Station', 'Efficient budget stay close to the station.', 'Paharganj', 'Delhi', 'Delhi', 3],
  ['Taj Cidade de Goa Horizon', 'Resort-style beach escape near Panaji.', 'Vainguinim Beach', 'Goa', 'Goa', 5],
  ['Novotel Goa Candolim', 'Family-friendly hotel near Candolim beach.', 'Anna Waddo, Candolim', 'Goa', 'Goa', 5],
  ['Fairfield by Marriott Goa Anjuna', 'Contemporary stay close to North Goa nightlife.', 'Anjuna', 'Goa', 'Goa', 4],
  ['Lemon Tree Amarante Beach Resort', 'Portuguese-style resort near Candolim.', 'Candolim', 'Goa', 'Goa', 4],
  ['The Leela Palace Bengaluru', 'Garden city palace hotel on Old Airport Road.', 'HAL Old Airport Road', 'Bangalore', 'Karnataka', 5],
  ['Taj MG Road Bengaluru', 'Central business hotel near MG Road.', 'MG Road', 'Bangalore', 'Karnataka', 5],
  ['Radisson Blu Atria Bengaluru', 'Convenient central hotel near Cubbon Park.', 'Palace Road', 'Bangalore', 'Karnataka', 4],
  ['Lemon Tree Premier Ulsoor Lake', 'Business-friendly lake area stay.', 'Ulsoor Lake', 'Bangalore', 'Karnataka', 4],
  ['Rambagh Palace Jaipur', 'Royal palace hotel with heritage courtyards.', 'Bhawani Singh Road', 'Jaipur', 'Rajasthan', 5],
  ['ITC Rajputana Jaipur', 'Luxury hotel inspired by Rajputana architecture.', 'Palace Road', 'Jaipur', 'Rajasthan', 5],
  ['Hilton Jaipur', 'Upscale city hotel near Civil Lines.', 'Hawa Sadak', 'Jaipur', 'Rajasthan', 5],
  ['Lemon Tree Premier Jaipur', 'Comfortable city hotel for family and business stays.', 'Bani Park', 'Jaipur', 'Rajasthan', 4],
  ['ITC Grand Chola Chennai', 'Landmark luxury hotel near Guindy.', 'Mount Road, Guindy', 'Chennai', 'Tamil Nadu', 5],
  ['Taj Coromandel Chennai', 'Premium Nungambakkam business hotel.', 'Nungambakkam High Road', 'Chennai', 'Tamil Nadu', 5],
  ['Radisson Blu Hotel Chennai City Centre', 'Central hotel near Egmore and Express Avenue.', 'Ethiraj Salai', 'Chennai', 'Tamil Nadu', 4],
  ['Lemon Tree Hotel Shimona Chennai', 'Practical stay near Chennai Trade Centre.', 'Manapakkam', 'Chennai', 'Tamil Nadu', 4]
].map(([name, description, address, city, state, starRating]) => ({
  name: String(name),
  description: String(description),
  address: String(address),
  city: String(city),
  state: String(state),
  country: 'India',
  starRating: Number(starRating),
  amenities: hotelAmenities,
  images: hotelImages(String(name)),
  isActive: true
}));

const cabs: CabSeed[] = [
  ['Sedan', 299, 16, 'Mumbai', 'Pune'],
  ['SUV', 499, 24, 'Mumbai', 'Nashik'],
  ['Electric', 349, 18, 'Mumbai', 'Lonavala'],
  ['Sedan', 320, 17, 'Delhi', 'Agra'],
  ['SUV', 540, 25, 'Delhi', 'Jaipur'],
  ['Electric', 380, 19, 'Delhi', 'Gurugram'],
  ['Sedan', 280, 15, 'Bangalore', 'Mysuru'],
  ['SUV', 520, 24, 'Bangalore', 'Coorg'],
  ['Electric', 360, 18, 'Bangalore', 'Whitefield'],
  ['Sedan', 270, 15, 'Chennai', 'Pondicherry'],
  ['SUV', 510, 23, 'Chennai', 'Mahabalipuram'],
  ['Electric', 340, 17, 'Chennai', 'OMR'],
  ['Sedan', 310, 16, 'Goa', 'Calangute'],
  ['SUV', 560, 26, 'Goa', 'Dudhsagar'],
  ['Electric', 390, 19, 'Goa', 'Panaji'],
  ['Sedan', 300, 16, 'Kolkata', 'Digha'],
  ['SUV', 530, 24, 'Kolkata', 'Sundarbans'],
  ['Electric', 350, 18, 'Kolkata', 'Salt Lake'],
  ['Sedan', 290, 15, 'Jaipur', 'Ajmer'],
  ['SUV', 550, 25, 'Jaipur', 'Pushkar'],
  ['Electric', 360, 18, 'Hyderabad', 'HITEC City'],
  ['Sedan', 310, 16, 'Hyderabad', 'Warangal'],
  ['SUV', 570, 25, 'Ahmedabad', 'Vadodara'],
  ['Electric', 370, 18, 'Pune', 'Lavasa']
].map(([cabType, baseFare, perKmRate, originCity, destinationCity]) => ({
  cabType: String(cabType),
  baseFare: Number(baseFare),
  perKmRate: Number(perKmRate),
  originCity: String(originCity),
  destinationCity: String(destinationCity),
  isAvailable: true
}));

const buses: BusSeed[] = [
  ['MH12-AC-2201', 'Neeta Volvo', 'Mumbai', 'Pune', 1, '06:30', '10:00', 650, 'AC Sleeper'],
  ['MH01-SL-1044', 'Purple Bus', 'Mumbai', 'Goa', 1, '20:30', '08:30', 1450, 'AC Sleeper'],
  ['DL01-AC-8120', 'Zingbus', 'Delhi', 'Jaipur', 1, '07:15', '12:30', 720, 'AC Seater'],
  ['DL02-SL-9045', 'IntrCity SmartBus', 'Delhi', 'Agra', 1, '09:00', '13:15', 560, 'AC Seater'],
  ['KA05-AC-7731', 'VRL Travels', 'Bangalore', 'Chennai', 2, '22:00', '05:30', 1180, 'AC Sleeper'],
  ['KA03-SL-6618', 'SRS Travels', 'Bangalore', 'Mysuru', 2, '08:00', '11:30', 420, 'Non AC Seater'],
  ['TN07-AC-5534', 'Parveen Travels', 'Chennai', 'Pondicherry', 2, '06:45', '10:15', 520, 'AC Seater'],
  ['TN10-SL-9912', 'KPN Travels', 'Chennai', 'Bangalore', 2, '21:30', '05:15', 1260, 'AC Sleeper'],
  ['GA08-AC-4432', 'Kadamba Transport', 'Goa', 'Mumbai', 3, '19:00', '07:00', 1390, 'AC Sleeper'],
  ['GA04-SL-1278', 'Paulo Travels', 'Goa', 'Bangalore', 3, '18:30', '07:30', 1520, 'AC Sleeper'],
  ['WB19-AC-3301', 'Shyamoli Paribahan', 'Kolkata', 'Digha', 3, '06:15', '11:45', 610, 'AC Seater'],
  ['WB07-SL-7811', 'Greenline', 'Kolkata', 'Bhubaneswar', 3, '21:00', '06:20', 1210, 'AC Sleeper'],
  ['RJ14-AC-4788', 'RSRTC Volvo', 'Jaipur', 'Delhi', 4, '06:00', '11:15', 760, 'AC Seater'],
  ['RJ19-SL-3241', 'Mahalaxmi Travels', 'Jaipur', 'Udaipur', 4, '20:15', '05:45', 1120, 'AC Sleeper'],
  ['TS09-AC-8840', 'Orange Tours', 'Hyderabad', 'Bangalore', 4, '21:30', '07:15', 1450, 'AC Sleeper'],
  ['TS05-SL-6312', 'Morning Star Travels', 'Hyderabad', 'Vijayawada', 4, '08:30', '14:15', 690, 'AC Seater'],
  ['GJ01-AC-5209', 'Gujarat Travels', 'Ahmedabad', 'Vadodara', 5, '07:00', '09:30', 380, 'AC Seater'],
  ['GJ18-SL-4508', 'Patel Tours', 'Ahmedabad', 'Udaipur', 5, '22:00', '05:45', 980, 'AC Sleeper'],
  ['MH14-AC-7342', 'MSRTC Shivneri', 'Pune', 'Mumbai', 5, '06:00', '09:45', 520, 'AC Seater'],
  ['MH20-SL-8853', 'Hans Travels', 'Pune', 'Indore', 5, '20:00', '07:30', 1320, 'AC Sleeper'],
  ['UP16-AC-4012', 'Laxmi Holidays', 'Delhi', 'Lucknow', 6, '21:00', '06:40', 1240, 'AC Sleeper'],
  ['KL07-SL-2077', 'Kallada Travels', 'Bangalore', 'Kochi', 6, '19:30', '07:00', 1560, 'AC Sleeper'],
  ['OD02-AC-3098', 'Dolphin Bus Service', 'Kolkata', 'Puri', 6, '20:30', '07:45', 1180, 'AC Sleeper'],
  ['TN22-AC-9006', 'YBM Travels', 'Chennai', 'Coimbatore', 6, '22:15', '06:30', 1090, 'AC Sleeper']
].map(([busNumber, operator, origin, destination, day, departure, arrival, price, busType], index) => ({
  busNumber: String(busNumber),
  operator: String(operator),
  origin: String(origin),
  destination: String(destination),
  departureTime: at(Number(day), String(departure)),
  arrivalTime: at(Number(day) + (String(arrival) < String(departure) ? 1 : 0), String(arrival)),
  price: Number(price),
  totalSeats: 40 + (index % 5) * 4,
  availableSeats: 12 + (index % 20),
  busType: String(busType)
}));

async function saveOrUpdate<T extends ObjectLiteral>(
  repository: Repository<T>,
  where: FindOptionsWhere<T>,
  payload: DeepPartial<T>
) {
  const existing = await repository.findOne({ where });

  if (existing) {
    repository.merge(existing, payload);
    return repository.save(existing);
  }

  return repository.save(repository.create(payload));
}

async function seedTravelData() {
  await dataSource.initialize();

  try {
    const flightRepository = dataSource.getRepository(FlightEntity);
    const trainRepository = dataSource.getRepository(TrainEntity);
    const hotelRepository = dataSource.getRepository(HotelEntity);
    const cabRepository = dataSource.getRepository(CabEntity);
    const busRepository = dataSource.getRepository(BusEntity);

    for (const flight of flights) {
      await saveOrUpdate(
        flightRepository,
        { flightNumber: flight.flightNumber, departureTime: flight.departureTime },
        flight
      );
    }

    for (const train of trains) {
      await saveOrUpdate(
        trainRepository,
        { trainNumber: train.trainNumber, departureTime: train.departureTime },
        train
      );
    }

    for (const hotel of hotels) {
      await saveOrUpdate(
        hotelRepository,
        { name: hotel.name, city: hotel.city, address: hotel.address },
        hotel
      );
    }

    for (const cab of cabs) {
      await saveOrUpdate(
        cabRepository,
        {
          cabType: cab.cabType,
          originCity: cab.originCity,
          destinationCity: cab.destinationCity
        },
        cab
      );
    }

    for (const bus of buses) {
      await saveOrUpdate(
        busRepository,
        { busNumber: bus.busNumber, departureTime: bus.departureTime },
        bus
      );
    }

    console.log(
      `Seeded travel data: ${flights.length} flights, ${trains.length} trains, ${hotels.length} hotels, ${cabs.length} cabs, ${buses.length} buses.`
    );
  } finally {
    await dataSource.destroy();
  }
}

seedTravelData().catch(async (error) => {
  console.error('Travel seed failed.');
  console.error(error);

  if (dataSource.isInitialized) {
    await dataSource.destroy();
  }

  process.exit(1);
});
