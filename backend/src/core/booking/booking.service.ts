import crypto from 'node:crypto';
import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, EntityManager, Repository } from 'typeorm';
import { CabEntity } from 'src/core/cab/entities/cab.entity';
import { FlightEntity } from 'src/core/flight/entities/flight.entity';
import { HotelEntity } from 'src/core/hotel/entities/hotel.entity';
import { PaymentEntity } from 'src/core/payment/entities/payment.entity';
import { TrainEntity } from 'src/core/train/entities/train.entity';
import { UserEntity } from 'src/core/user/entities/user.entity';
import { BookingStatus } from 'src/enums/booking-status.enum';
import { BookingType } from 'src/enums/booking-type.enum';
import { PaymentStatus } from 'src/enums/payment-status.enum';
import { AuthenticatedUser } from 'src/types';
import { ConfirmRazorpayBookingDto } from './dto/confirm-razorpay-booking.dto';
import { CreateBookingDto } from './dto/create-booking.dto';
import { BookingEntity } from './entities/booking.entity';

@Injectable()
export class BookingService {
  constructor(
    @InjectRepository(BookingEntity)
    private readonly bookingRepository: Repository<BookingEntity>,
    @InjectRepository(PaymentEntity)
    private readonly paymentRepository: Repository<PaymentEntity>,
    private readonly configService: ConfigService,
    private readonly dataSource: DataSource
  ) {}

  async create(user: AuthenticatedUser, payload: CreateBookingDto) {
    const currentUser = await this.getAuthenticatedUser(user);
    const userId = currentUser.id;

    const booking = this.bookingRepository.create({
      userId,
      bookingType: payload.bookingType,
      referenceId: payload.referenceId,
      totalAmount: payload.totalAmount,
      travellerDetails: payload.travellerDetails ?? null,
      contactDetails: payload.contactDetails ?? null,
      status: BookingStatus.PENDING
    });

    return this.bookingRepository.save(booking);
  }

  async confirmRazorpay(user: AuthenticatedUser, payload: ConfirmRazorpayBookingDto) {
    console.log('[Bookings] Verifying Razorpay payment before DB save', {
      bookingType: payload.bookingType,
      bookingId: payload.bookingId,
      referenceId: payload.referenceId,
      razorpayOrderId: payload.razorpay_order_id,
      razorpayPaymentId: payload.razorpay_payment_id
    });
    this.verifyRazorpaySignature(payload);
    const currentUser = await this.getAuthenticatedUser(user);
    const userId = currentUser.id;
    console.log('[Bookings] Razorpay payment verified, starting DB transaction', {
      bookingType: payload.bookingType,
      referenceId: payload.referenceId
    });

    const existingPayment = await this.paymentRepository.findOne({
      where: {
        transactionId: payload.razorpay_payment_id
      },
      relations: {
        booking: true
      }
    });

    if (existingPayment?.booking) {
      if (existingPayment.userId !== userId) {
        throw new ForbiddenException('You do not have access to this payment');
      }

      await this.dataSource.transaction(async (manager) => {
        await this.ensureNonFlightReference(manager, payload);
      });

      return {
        booking: existingPayment.booking,
        payment: existingPayment
      };
    }

    return this.dataSource.transaction(async (manager) => {
      if (payload.bookingType === BookingType.FLIGHT) {
        if (!payload.flightDetails) {
          throw new BadRequestException('Flight details are required for flight booking confirmation');
        }

        const existingFlight = await manager.findOne(FlightEntity, {
          where: { id: payload.referenceId }
        });

        if (!existingFlight) {
          const flight = manager.create(FlightEntity, {
            id: payload.referenceId,
            flightNumber: payload.flightDetails.flightNumber,
            airline: payload.flightDetails.airline,
            origin: payload.flightDetails.origin,
            destination: payload.flightDetails.destination,
            departureTime: new Date(payload.flightDetails.departureTime),
            arrivalTime: new Date(payload.flightDetails.arrivalTime),
            price: payload.flightDetails.price,
            totalSeats: payload.flightDetails.totalSeats,
            availableSeats: payload.flightDetails.availableSeats,
            classType: payload.flightDetails.classType
          });

          await manager.save(flight);
          console.log('[Bookings] Flight row inserted for confirmed booking', {
            flightId: flight.id,
            flightNumber: flight.flightNumber
          });
        }
      }

      if (payload.bookingType === BookingType.TRAIN) {
        await this.ensureTrainReference(manager, payload);
      }

      if (payload.bookingType === BookingType.CAB) {
        await this.ensureCabReference(manager, payload);
      }

      if (payload.bookingType === BookingType.HOTEL) {
        await this.ensureHotelReference(manager, payload);
      }

      const booking = payload.bookingId
        ? await manager.findOne(BookingEntity, {
            where: { id: payload.bookingId, userId }
          })
        : await manager.findOne(BookingEntity, {
            where: {
              userId,
              bookingType: payload.bookingType,
              referenceId: payload.referenceId
            },
            order: { bookedAt: 'DESC' }
          });

      if (payload.bookingId && !booking) {
        throw new NotFoundException('Pending booking not found');
      }

      const bookingToSave =
        booking ??
        manager.create(BookingEntity, {
          userId,
          bookingType: payload.bookingType,
          referenceId: payload.referenceId
        });

      bookingToSave.bookingType = payload.bookingType;
      bookingToSave.referenceId = payload.referenceId;
      bookingToSave.totalAmount = payload.totalAmount;
      bookingToSave.travellerDetails =
        payload.travellerDetails ?? bookingToSave.travellerDetails ?? null;
      bookingToSave.contactDetails =
        payload.contactDetails ?? bookingToSave.contactDetails ?? null;
      bookingToSave.status = BookingStatus.CONFIRMED;

      const savedBooking = await manager.save(bookingToSave);
      console.log('Saved booking:', {
        bookingId: savedBooking.id,
        bookingType: savedBooking.bookingType,
        referenceId: savedBooking.referenceId,
        status: savedBooking.status
      });
      console.log('[Bookings] Booking row confirmed after Razorpay verification', {
        bookingId: savedBooking.id,
        referenceId: savedBooking.referenceId
      });

      const payment = manager.create(PaymentEntity, {
        bookingId: savedBooking.id,
        userId,
        amount: payload.totalAmount,
        method: payload.method,
        status: PaymentStatus.SUCCESS,
        transactionId: payload.razorpay_payment_id,
        paidAt: new Date()
      });

      const savedPayment = await manager.save(payment);

      return {
        booking: savedBooking,
        payment: savedPayment
      };
    });
  }

  findMine(userId: string) {
    return this.bookingRepository.find({
      where: { userId },
      order: { bookedAt: 'DESC' }
    });
  }

  async findOne(id: string, user: AuthenticatedUser) {
    const booking = await this.bookingRepository.findOne({
      where: { id },
      relations: { payments: true, user: true }
    });

    if (!booking) {
      throw new NotFoundException('Booking not found');
    }

    if (user.role !== 'ADMIN' && booking.userId !== user.id) {
      throw new ForbiddenException('You do not have access to this booking');
    }

    return booking;
  }

  async cancel(id: string, user: AuthenticatedUser) {
    const booking = await this.findOne(id, user);
    booking.status = BookingStatus.CANCELLED;
    return this.bookingRepository.save(booking);
  }

  findAll() {
    return this.bookingRepository.find({
      relations: { user: true, payments: true },
      order: { bookedAt: 'DESC' }
    });
  }

  private async ensureNonFlightReference(
    manager: EntityManager,
    payload: ConfirmRazorpayBookingDto
  ) {
    if (payload.bookingType === BookingType.TRAIN) {
      await this.ensureTrainReference(manager, payload);
    }

    if (payload.bookingType === BookingType.CAB) {
      await this.ensureCabReference(manager, payload);
    }

    if (payload.bookingType === BookingType.HOTEL) {
      await this.ensureHotelReference(manager, payload);
    }
  }

  private async ensureTrainReference(
    manager: EntityManager,
    payload: ConfirmRazorpayBookingDto
  ) {
    if (!payload.trainDetails) {
      throw new BadRequestException('Train details are required for train booking confirmation');
    }

    const existingTrain = await manager.findOne(TrainEntity, {
      where: { id: payload.referenceId }
    });

    if (existingTrain) {
      return;
    }

    const train = manager.create(TrainEntity, {
      id: payload.referenceId,
      trainNumber: payload.trainDetails.trainNumber,
      name: payload.trainDetails.name,
      origin: payload.trainDetails.origin,
      destination: payload.trainDetails.destination,
      departureTime: new Date(payload.trainDetails.departureTime),
      arrivalTime: new Date(payload.trainDetails.arrivalTime),
      price: payload.trainDetails.price,
      totalSeats: payload.trainDetails.totalSeats,
      availableSeats: payload.trainDetails.availableSeats,
      classType: payload.trainDetails.classType
    });

    await manager.save(train);
    console.log('[Bookings] Train row inserted for confirmed booking', {
      trainId: train.id,
      trainNumber: train.trainNumber
    });
  }

  private async ensureCabReference(
    manager: EntityManager,
    payload: ConfirmRazorpayBookingDto
  ) {
    if (!payload.cabDetails) {
      throw new BadRequestException('Cab details are required for cab booking confirmation');
    }

    const existingCab = await manager.findOne(CabEntity, {
      where: { id: payload.referenceId }
    });

    if (existingCab) {
      return;
    }

    const cab = manager.create(CabEntity, {
      id: payload.referenceId,
      cabType: payload.cabDetails.cabType,
      baseFare: payload.cabDetails.baseFare,
      perKmRate: payload.cabDetails.perKmRate,
      originCity: payload.cabDetails.originCity,
      destinationCity: payload.cabDetails.destinationCity,
      isAvailable: payload.cabDetails.isAvailable ?? true
    });

    await manager.save(cab);
    console.log('[Bookings] Cab row inserted for confirmed booking', {
      cabId: cab.id,
      cabType: cab.cabType
    });
  }

  private async ensureHotelReference(
    manager: EntityManager,
    payload: ConfirmRazorpayBookingDto
  ) {
    if (!payload.hotelDetails) {
      throw new BadRequestException('Hotel details are required for hotel booking confirmation');
    }

    let referenceId = payload.referenceId;
    const existingHotel = await manager.findOne(HotelEntity, {
      where: { id: payload.referenceId }
    });
    const hotelByIdentity =
      existingHotel ??
      (await manager
        .createQueryBuilder(HotelEntity, 'hotel')
        .where('LOWER(TRIM(hotel.name)) = LOWER(TRIM(:name))', {
          name: payload.hotelDetails.name
        })
        .andWhere('LOWER(TRIM(hotel.city)) = LOWER(TRIM(:city))', {
          city: payload.hotelDetails.city
        })
        .andWhere('LOWER(TRIM(hotel.address)) = LOWER(TRIM(:address))', {
          address: payload.hotelDetails.address
        })
        .getOne());

    if (hotelByIdentity) {
      payload.referenceId = hotelByIdentity.id;
      return;
    }

    const hotel = manager.create(HotelEntity, {
      id: referenceId,
      name: payload.hotelDetails.name,
      description: payload.hotelDetails.description,
      address: payload.hotelDetails.address,
      city: payload.hotelDetails.city,
      state: payload.hotelDetails.state,
      country: payload.hotelDetails.country,
      starRating: payload.hotelDetails.starRating,
      amenities: payload.hotelDetails.amenities,
      images: payload.hotelDetails.images,
      isActive: payload.hotelDetails.isActive ?? true
    });

    await manager.save(hotel);
    referenceId = hotel.id;
    payload.referenceId = referenceId;
    console.log('[Bookings] Hotel row inserted for confirmed booking', {
      hotelId: hotel.id,
      hotelName: hotel.name
    });
  }

  private verifyRazorpaySignature(payload: ConfirmRazorpayBookingDto) {
    const keySecret =
      this.configService.get<string>('RAZORPAY_KEY_SECRET') ?? process.env.RAZORPAY_KEY_SECRET;

    if (!keySecret) {
      throw new BadRequestException('Razorpay key secret is not configured');
    }

    const expectedSignature = crypto
      .createHmac('sha256', keySecret)
      .update(`${payload.razorpay_order_id}|${payload.razorpay_payment_id}`)
      .digest('hex');

    const expectedBuffer = Buffer.from(expectedSignature);
    const receivedBuffer = Buffer.from(payload.razorpay_signature);
    const isValid =
      expectedBuffer.length === receivedBuffer.length &&
      crypto.timingSafeEqual(expectedBuffer, receivedBuffer);

    if (!isValid) {
      throw new BadRequestException('Invalid payment signature');
    }
  }

  private async getAuthenticatedUser(user: AuthenticatedUser) {
    const userRepository = this.dataSource.getRepository(UserEntity);
    const clauses: string[] = [];
    const parameters: Record<string, string> = {};

    if (user.id) {
      clauses.push('user.id = :id');
      parameters.id = user.id;
    }

    if (user.email?.trim()) {
      clauses.push('LOWER(user.email) = LOWER(:email)');
      parameters.email = user.email.trim();
    }

    if (user.phone?.trim()) {
      clauses.push('user.phone = :phone');
      parameters.phone = user.phone.trim();
    }

    const currentUser =
      clauses.length > 0
        ? await userRepository
            .createQueryBuilder('user')
            .where(clauses.join(' OR '), parameters)
            .getOne()
        : null;

    if (!currentUser) {
      throw new NotFoundException('User not found');
    }

    return currentUser;
  }
}
