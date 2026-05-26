import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { In, Repository } from "typeorm";
import { InventoryEntity } from "src/core/inventory/entities/inventory.entity";
import { RoomEntity } from "src/core/room/entities/room.entity";
import { CreateHotelDto } from "../dto/create-hotel.dto";
import { HotelEntity } from "../entities/hotel.entity";

const HOTEL_IMAGE_FALLBACKS: Record<string, string[]> = {
  default: [
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&h=800&fit=crop&q=80",
    "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1200&h=800&fit=crop&q=80",
    "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1200&h=800&fit=crop&q=80",
    "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=1200&h=800&fit=crop&q=80",
    "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1200&h=800&fit=crop&q=80",
  ],
  mumbai: [
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&h=800&fit=crop&q=80",
    "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200&h=800&fit=crop&q=80",
    "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&h=800&fit=crop&q=80",
    "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&h=800&fit=crop&q=80",
    "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&h=800&fit=crop&q=80",
  ],
  usa: [
    "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=1200&h=800&fit=crop&q=80",
    "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=1200&h=800&fit=crop&q=80",
    "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1200&h=800&fit=crop&q=80",
    "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1200&h=800&fit=crop&q=80",
    "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=1200&h=800&fit=crop&q=80",
  ],
};

const ROOM_IMAGE_FALLBACKS = [
  "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&h=800&fit=crop&q=80",
  "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&h=800&fit=crop&q=80",
  "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1200&h=800&fit=crop&q=80",
];

@Injectable()
export class HotelService {
  constructor(
    @InjectRepository(HotelEntity)
    private readonly hotelRepository: Repository<HotelEntity>,
    @InjectRepository(RoomEntity)
    private readonly roomRepository: Repository<RoomEntity>,
    @InjectRepository(InventoryEntity)
    private readonly inventoryRepository: Repository<InventoryEntity>,
  ) {}

  async create(createHotelDto: CreateHotelDto) {
    const hotelPayload = this.sanitizeHotelPayload(createHotelDto);

    await this.assertHotelIdentityIsUnique(hotelPayload);

    try {
      const hotel = this.hotelRepository.create(hotelPayload);
      return await this.hotelRepository.save(hotel);
    } catch (error) {
      if (this.isUniqueViolation(error)) {
        throw new ConflictException(
          "A hotel with the same name, city, and address already exists",
        );
      }

      throw error;
    }
  }

  findAll() {
    return this.hotelRepository
      .createQueryBuilder("hotel")
      .leftJoinAndSelect("hotel.rooms", "rooms")
      .where("hotel.isActive = :isActive", { isActive: true })
      .andWhere("NOT " + this.generatedTemplateHotelSql("hotel"))
      .orderBy("hotel.createdAt", "DESC")
      .getMany()
      .then((hotels) =>
        hotels.map((hotel) => this.withDisplayHotelImages(hotel)),
      );
  }

  async findOne(id: string) {
    const hotel = await this.hotelRepository.findOne({
      where: { id, isActive: true },
      relations: {
        rooms: true,
      },
    });

    if (!hotel) {
      throw new NotFoundException("Hotel not found");
    }

    return this.withDisplayHotelImages(hotel);
  }

  async getRooms(id: string) {
    const hotel = await this.findOne(id);

    const rooms = await this.roomRepository.find({
      where: {
        hotelId: id,
        isActive: true,
      },
      order: {
        pricePerNight: "ASC",
      },
    });

    return rooms.map((room) => this.withDisplayRoomImages(room, hotel));
  }

  async search(params: {
    destination?: string;
    city?: string;
    checkIn?: string;
    checkOut?: string;
    guests?: number;
    rooms?: number;
  }) {
    const destination = params.destination?.trim() || params.city?.trim();
    const hotelQuery = this.hotelRepository
      .createQueryBuilder("hotel")
      .leftJoinAndSelect("hotel.rooms", "rooms")
      .where("hotel.isActive = :isActive", { isActive: true })
      .andWhere("NOT " + this.generatedTemplateHotelSql("hotel"))
      .orderBy("hotel.createdAt", "DESC");

    if (destination) {
      hotelQuery.andWhere("LOWER(TRIM(hotel.city)) = :destination", {
        destination: this.normalizeIdentityPart(destination),
      });
    }

    const hotels = await hotelQuery.getMany();

    const requestedRooms = Math.max(params.rooms ?? 1, 1);
    const requestedGuests = Math.max(params.guests ?? 1, 1);
    const stayDates = this.getStayDates(params.checkIn, params.checkOut);
    const availableRoomIds = await this.getAvailableRoomIdsForDates(
      hotels,
      stayDates,
    );

    return hotels
      .map((hotel) => {
        const displayHotel = this.withDisplayHotelImages(hotel);
        const rooms = (displayHotel.rooms ?? [])
          .filter(
            (room) =>
              room.isActive &&
              (!availableRoomIds || availableRoomIds.has(room.id)),
          )
          .sort((a, b) => a.pricePerNight - b.pricePerNight);

        return {
          ...displayHotel,
          rooms,
          pricePerNight: this.getLowestRoomPrice(rooms),
          rating: this.getDisplayRating(displayHotel.starRating),
          ratingLabel: `${displayHotel.starRating || 3}-star hotel`,
          reviewCount: this.getReviewCount(displayHotel),
          freeCancellation: true,
          breakfastIncluded: this.hasAmenity(
            displayHotel.amenities,
            "Breakfast",
          ),
          location: {
            distanceFromCenter: this.getDistanceFromCenter(displayHotel),
          },
        };
      })
      .filter((hotel) => {
        if (hotel.rooms.length === 0) {
          return true;
        }

        if (hotel.rooms.length < requestedRooms) {
          return false;
        }

        const selectedRooms = [...hotel.rooms]
          .sort((a, b) => b.maxOccupancy - a.maxOccupancy)
          .slice(0, requestedRooms);

        return (
          selectedRooms.reduce((total, room) => total + room.maxOccupancy, 0) >=
          requestedGuests
        );
      });
  }

  private withDisplayHotelImages(hotel: HotelEntity) {
    hotel.images = this.getDisplayImages(
      hotel.images,
      this.getHotelFallbackImages(hotel),
    );

    if (hotel.rooms) {
      hotel.rooms = hotel.rooms.map((room) =>
        this.withDisplayRoomImages(room, hotel),
      );
    }

    return hotel;
  }

  private withDisplayRoomImages(room: RoomEntity, hotel: HotelEntity) {
    room.images = this.getDisplayImages(room.images, ROOM_IMAGE_FALLBACKS);
    return room;
  }

  private getDisplayImages(images: string[] | undefined, fallbacks: string[]) {
    const usableImages = (images ?? []).filter((image) =>
      this.isUsableImage(image),
    );
    const combinedImages = [...usableImages, ...fallbacks];

    return combinedImages.filter(
      (image, index) => combinedImages.indexOf(image) === index,
    );
  }

  private isUsableImage(image: string) {
    const normalizedImage = image.trim().toLowerCase();

    return (
      normalizedImage.length > 0 &&
      !normalizedImage.includes("placehold.co") &&
      !normalizedImage.includes("placeholder.com") &&
      !normalizedImage.includes("via.placeholder.com")
    );
  }

  private getHotelFallbackImages(hotel: HotelEntity) {
    const key = this.getHotelFallbackKey(hotel);
    return HOTEL_IMAGE_FALLBACKS[key] ?? HOTEL_IMAGE_FALLBACKS.default;
  }

  private getHotelFallbackKey(hotel: HotelEntity) {
    const city = this.normalizeIdentityPart(hotel.city);
    const country = this.normalizeIdentityPart(hotel.country);

    if (
      country === "usa" ||
      country === "united states" ||
      country === "united states of america" ||
      ["new york", "los angeles", "las vegas", "miami", "san francisco"].includes(
        city,
      )
    ) {
      return "usa";
    }

    return city;
  }

  private async getAvailableRoomIdsForDates(
    hotels: HotelEntity[],
    stayDates: string[],
  ) {
    if (stayDates.length === 0) {
      return undefined;
    }

    const roomIds = hotels.flatMap((hotel) =>
      (hotel.rooms ?? []).map((room) => room.id),
    );

    if (roomIds.length === 0) {
      return new Set<string>();
    }

    const inventoryRows = await this.inventoryRepository.find({
      where: {
        roomId: In(roomIds),
        date: In(stayDates),
      },
    });

    if (inventoryRows.length === 0) {
      return undefined;
    }

    const unavailableRoomIds = new Set(
      inventoryRows
        .filter(
          (inventory) => inventory.availableCount - inventory.bookedCount <= 0,
        )
        .map((inventory) => inventory.roomId),
    );

    return new Set(roomIds.filter((roomId) => !unavailableRoomIds.has(roomId)));
  }

  private getStayDates(checkIn?: string, checkOut?: string) {
    if (!checkIn || !checkOut) {
      return [];
    }

    const start = new Date(`${checkIn}T00:00:00`);
    const end = new Date(`${checkOut}T00:00:00`);

    if (
      Number.isNaN(start.getTime()) ||
      Number.isNaN(end.getTime()) ||
      end <= start
    ) {
      return [];
    }

    const dates: string[] = [];
    const cursor = new Date(start);

    while (cursor < end) {
      dates.push(cursor.toISOString().slice(0, 10));
      cursor.setDate(cursor.getDate() + 1);
    }

    return dates;
  }

  private getLowestRoomPrice(rooms: RoomEntity[]) {
    const roomPrices = rooms
      .filter((room) => room.isActive)
      .map((room) => room.pricePerNight);

    return roomPrices.length ? Math.min(...roomPrices) : 0;
  }

  private getDisplayRating(starRating: number) {
    return Math.min(
      9.6,
      Number((7.6 + Math.max(starRating, 3) * 0.35).toFixed(1)),
    );
  }

  private getReviewCount(hotel: HotelEntity) {
    const nameSeed = hotel.name
      .split("")
      .reduce((total, char) => total + char.charCodeAt(0), 0);

    return 420 + (nameSeed % 1800);
  }

  private hasAmenity(amenities: string[], needle: string) {
    return amenities.some((amenity) =>
      amenity.toLowerCase().includes(needle.toLowerCase()),
    );
  }

  private getDistanceFromCenter(hotel: HotelEntity) {
    const seed = hotel.name.length + hotel.city.length;
    const distance = 0.4 + (seed % 18) / 10;

    return `${distance.toFixed(1)} km from city centre`;
  }

  private async assertHotelIdentityIsUnique(hotel: CreateHotelDto) {
    const existingHotel = await this.hotelRepository
      .createQueryBuilder("hotel")
      .where("LOWER(TRIM(hotel.name)) = :name", {
        name: this.normalizeIdentityPart(hotel.name),
      })
      .andWhere("LOWER(TRIM(hotel.city)) = :city", {
        city: this.normalizeIdentityPart(hotel.city),
      })
      .andWhere("LOWER(TRIM(hotel.address)) = :address", {
        address: this.normalizeIdentityPart(hotel.address),
      })
      .getOne();

    if (existingHotel) {
      throw new ConflictException(
        "A hotel with the same name, city, and address already exists",
      );
    }
  }

  private sanitizeHotelPayload(createHotelDto: CreateHotelDto): CreateHotelDto {
    return {
      ...createHotelDto,
      name: this.normalizeWhitespace(createHotelDto.name),
      description: createHotelDto.description.trim(),
      address: this.normalizeWhitespace(createHotelDto.address),
      city: this.normalizeWhitespace(createHotelDto.city),
      state: this.normalizeWhitespace(createHotelDto.state),
      country: this.normalizeWhitespace(createHotelDto.country),
    };
  }

  private normalizeIdentityPart(value: string) {
    return this.normalizeWhitespace(value).toLowerCase();
  }

  private normalizeWhitespace(value: string) {
    return value.trim().replace(/\s+/g, " ");
  }

  private isUniqueViolation(error: unknown) {
    return (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      (error as { code?: string }).code === "23505"
    );
  }

  private generatedTemplateHotelSql(alias: string) {
    return `(
      ${alias}.name = CONCAT('The ', ${alias}.city, ' Grand')
      OR ${alias}.name = CONCAT(${alias}.city, ' Vista Resort')
      OR ${alias}.name = CONCAT('Lemon Tree ', ${alias}.city, ' Central')
      OR ${alias}.name = CONCAT('FabHotel ', ${alias}.city, ' Comforts')
      OR ${alias}.name = CONCAT('Radisson ', ${alias}.city, ' Square')
    )`;
  }
}
