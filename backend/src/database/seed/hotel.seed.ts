import 'reflect-metadata';
import 'dotenv/config';
import { DataSource, Repository } from 'typeorm';
import { HotelEntity } from 'src/core/hotel/entities/hotel.entity';
import { InventoryEntity } from 'src/core/inventory/entities/inventory.entity';
import { RoomEntity } from 'src/core/room/entities/room.entity';
import { CURATED_HOTELS_BY_CITY, SeedRoom } from 'src/core/hotel/data/seed-hotels';

const INVENTORY_DAYS = 180;
const UPSERT_CHUNK_SIZE = 500;

const dataSource = new DataSource({
  type: 'postgres',
  host: process.env.DATABASE_HOST ?? 'localhost',
  port: Number(process.env.DATABASE_PORT ?? 5432),
  username: process.env.DATABASE_USER ?? process.env.DATABASE_USERNAME ?? 'postgres',
  password: process.env.DATABASE_PASSWORD ?? 'postgres',
  database: process.env.DATABASE_NAME ?? 'cognexia_safar',
  entities: [HotelEntity, RoomEntity, InventoryEntity],
  synchronize: (process.env.DATABASE_SYNC ?? 'true') === 'true',
  logging: (process.env.DATABASE_LOGGING ?? 'false') === 'true',
  ssl:
    (process.env.DATABASE_SSL ?? 'false') === 'true'
      ? { rejectUnauthorized: false }
      : false
});

function nextDates(days: number) {
  const start = new Date();
  start.setHours(0, 0, 0, 0);

  return Array.from({ length: days }, (_, index) => {
    const date = new Date(start);
    date.setDate(start.getDate() + index);
    return date.toISOString().slice(0, 10);
  });
}

async function upsertRoom(
  roomRepository: Repository<RoomEntity>,
  hotelId: string,
  seedRoom: SeedRoom
) {
  const { availableRooms, ...roomPayload } = seedRoom;
  const existingRoom = await roomRepository.findOne({
    where: {
      hotelId,
      type: seedRoom.type
    }
  });

  if (existingRoom) {
    roomRepository.merge(existingRoom, roomPayload, { hotelId });
    return {
      room: await roomRepository.save(existingRoom),
      availableRooms
    };
  }

  const room = roomRepository.create({
    ...roomPayload,
    hotelId
  });

  return {
    room: await roomRepository.save(room),
    availableRooms
  };
}

async function seedInventory(
  inventoryRepository: Repository<InventoryEntity>,
  roomId: string,
  availableRooms: number,
  dates: string[]
) {
  const rows = dates.map((date) =>
    inventoryRepository.create({
      roomId,
      date,
      availableCount: availableRooms,
      bookedCount: 0
    })
  );

  for (let index = 0; index < rows.length; index += UPSERT_CHUNK_SIZE) {
    await inventoryRepository.upsert(rows.slice(index, index + UPSERT_CHUNK_SIZE), [
      'roomId',
      'date'
    ]);
  }
}

async function seedHotels() {
  await dataSource.initialize();

  const hotelRepository = dataSource.getRepository(HotelEntity);
  const roomRepository = dataSource.getRepository(RoomEntity);
  const inventoryRepository = dataSource.getRepository(InventoryEntity);
  const dates = nextDates(INVENTORY_DAYS);
  const seedHotels = Object.values(CURATED_HOTELS_BY_CITY).flat();
  let hotelCount = 0;
  let roomCount = 0;

  try {
    for (const seedHotel of seedHotels) {
      const existingHotel = await hotelRepository.findOne({
        where: {
          name: seedHotel.hotel.name,
          city: seedHotel.hotel.city,
          address: seedHotel.hotel.address
        }
      });

      const hotel = existingHotel
        ? await hotelRepository.save(
            hotelRepository.merge(existingHotel, seedHotel.hotel, { isActive: true })
          )
        : await hotelRepository.save(
            hotelRepository.create({ ...seedHotel.hotel, isActive: true })
          );

      hotelCount += 1;

      for (const seedRoom of seedHotel.rooms) {
        const { room, availableRooms } = await upsertRoom(
          roomRepository,
          hotel.id,
          seedRoom
        );

        await seedInventory(inventoryRepository, room.id, availableRooms, dates);
        roomCount += 1;
      }
    }

    console.log(
      `Seeded ${hotelCount} hotels, ${roomCount} room types, and ${dates.length} days of inventory.`
    );
  } finally {
    await dataSource.destroy();
  }
}

seedHotels().catch(async (error) => {
  console.error('Hotel seed failed.');
  console.error(error);

  if (dataSource.isInitialized) {
    await dataSource.destroy();
  }

  process.exit(1);
});
