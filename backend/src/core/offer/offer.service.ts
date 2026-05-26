import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { LessThanOrEqual, MoreThanOrEqual, Repository } from 'typeorm';
import { ApplyOfferDto } from './dto/apply-offer.dto';
import { CreateOfferDto } from './dto/create-offer.dto';
import { OfferEntity } from './entities/offer.entity';

type TravelDealCategory = 'flight' | 'hotel' | 'train' | 'cabs';

type TravelDealOffer = {
  id: string;
  category: TravelDealCategory;
  tag: string;
  image: string;
  title: string;
  description: string;
  route: string;
  location: string;
  cta: string;
  bank: string;
  bankColor: string;
  from?: string;
  to?: string;
  destination?: string;
};

@Injectable()
export class OfferService {
  private readonly travelDeals: TravelDealOffer[] = [
    {
      id: 'flight-hdfc-mumbai-delhi',
      category: 'flight',
      tag: 'WEEKEND',
      title: 'Discover New Horizons',
      description:
        'Save on nonstop flights between Mumbai and Delhi with weekend fares.',
      route: 'Mumbai to Delhi',
      location: 'New Delhi',
      cta: 'View Flight Deal',
      image: '/media/home/offer/flight1.jpg',
      bank: 'HDFC Bank',
      bankColor: '#004C8F',
      from: 'Mumbai',
      to: 'Delhi'
    },
    {
      id: 'flight-sbi-bangalore-mumbai',
      category: 'flight',
      tag: 'SALE',
      title: 'Convenient Flights',
      description:
        'Book popular Bengaluru to Mumbai departures with limited partner fares.',
      route: 'Bangalore to Mumbai',
      location: 'Maharashtra',
      cta: 'Book Now',
      image: '/media/home/offer/flight2.jpg',
      bank: 'SBI Card',
      bankColor: '#1B3E8C',
      from: 'Bangalore',
      to: 'Mumbai'
    },
    {
      id: 'flight-axis-delhi-dubai',
      category: 'flight',
      tag: 'LIMITED',
      title: 'International Getaway',
      description: 'Grab limited-time fares on Delhi to Dubai international flights.',
      route: 'Delhi to Dubai',
      location: 'UAE',
      cta: 'Grab Deal',
      image: '/media/home/offer/flight3.jpg',
      bank: 'Axis Bank',
      bankColor: '#CC0000',
      from: 'Delhi',
      to: 'Dubai'
    },
    {
      id: 'hotel-hdfc-mumbai',
      category: 'hotel',
      tag: 'LUXURY',
      title: 'Luxury Hotel Deals',
      description: 'Enjoy premium Mumbai stays at discounted partner-bank rates.',
      route: 'Mumbai Hotels',
      location: 'Maharashtra',
      cta: 'View Hotel',
      image: '/media/home/offer/hotel1.jpg',
      bank: 'HDFC Bank',
      bankColor: '#004C8F',
      destination: 'Mumbai'
    },
    {
      id: 'hotel-sbi-manali',
      category: 'hotel',
      tag: 'WEEKEND',
      title: 'Hill Station Retreat',
      description: 'Relax at Manali hotels with special weekend stay savings.',
      route: 'Manali Stays',
      location: 'Himachal Pradesh',
      cta: 'Book Stay',
      image: '/media/home/offer/hotel2.jpg',
      bank: 'SBI Card',
      bankColor: '#1B3E8C',
      destination: 'Manali'
    },
    {
      id: 'hotel-axis-goa',
      category: 'hotel',
      tag: 'DEAL',
      title: 'Beach Resort Offer',
      description: "Unwind at Goa's beach resorts with limited-time room rates.",
      route: 'Goa Resorts',
      location: 'Goa',
      cta: 'Grab Deal',
      image: '/media/home/offer/hotel3.jpg',
      bank: 'Axis Bank',
      bankColor: '#CC0000',
      destination: 'Goa'
    },
    {
      id: 'train-hdfc-mumbai-goa',
      category: 'train',
      tag: 'WEEKEND',
      title: 'Weekend Beach Train Deal',
      description: 'Short-break rail fares and seat offers for Mumbai to Goa.',
      route: 'Mumbai to Goa',
      location: 'Goa',
      cta: 'View Weekend Deal',
      image: '/media/home/offer/train1.jpg',
      bank: 'HDFC Bank',
      bankColor: '#004C8F',
      from: 'Mumbai',
      to: 'Goa'
    },
    {
      id: 'train-sbi-delhi-jaipur',
      category: 'train',
      tag: 'WEEKEND',
      title: 'Heritage Rail Saver',
      description: 'Save on quick Delhi to Jaipur train getaways this season.',
      route: 'Delhi to Jaipur',
      location: 'Rajasthan',
      cta: 'Check Seats',
      image: '/media/home/offer/train2.jpg',
      bank: 'SBI Card',
      bankColor: '#1B3E8C',
      from: 'Delhi',
      to: 'Jaipur'
    },
    {
      id: 'train-axis-ratnagiri-madgaon',
      category: 'train',
      tag: 'WEEKEND',
      title: 'Konkan Weekend Escape',
      description: 'Special coastal rail seats on Ratnagiri to Madgaon routes.',
      route: 'Ratnagiri to Madgaon',
      location: 'Konkan Coast',
      cta: 'Grab Weekend Deal',
      image: '/media/home/offer/train3.jpg',
      bank: 'Axis Bank',
      bankColor: '#CC0000',
      from: 'Ratnagiri',
      to: 'Madgaon'
    },
    {
      id: 'cab-hdfc-mumbai-pune',
      category: 'cabs',
      tag: 'FIRST RIDE',
      title: 'First Ride Savings',
      description: 'Get extra savings on Mumbai to Pune outstation cab bookings.',
      route: 'Mumbai to Pune',
      location: 'Maharashtra',
      cta: 'Book Cab',
      image: '/media/home/offer/cab1.jpg',
      bank: 'HDFC Bank',
      bankColor: '#004C8F',
      from: 'Mumbai',
      to: 'Pune'
    },
    {
      id: 'cab-sbi-bangalore-mysuru',
      category: 'cabs',
      tag: 'WEEKEND',
      title: 'Weekend Ride Special',
      description: 'Flat discount on Bengaluru to Mysuru weekend cab rides.',
      route: 'Bangalore to Mysuru',
      location: 'Karnataka',
      cta: 'Grab Offer',
      image: '/media/home/offer/cab2.jpg',
      bank: 'SBI Card',
      bankColor: '#1B3E8C',
      from: 'Bangalore',
      to: 'Mysuru'
    },
    {
      id: 'cab-axis-delhi-agra',
      category: 'cabs',
      tag: 'DEAL',
      title: 'Outstation Cab Offer',
      description: 'Comfortable Delhi to Agra cab rides at exclusive fares.',
      route: 'Delhi to Agra',
      location: 'Uttar Pradesh',
      cta: 'Book Now',
      image: '/media/home/offer/cab3.jpg',
      bank: 'Axis Bank',
      bankColor: '#CC0000',
      from: 'Delhi',
      to: 'Agra'
    }
  ];

  constructor(
    @InjectRepository(OfferEntity)
    private readonly offerRepository: Repository<OfferEntity>
  ) {}

  create(payload: CreateOfferDto) {
    const offer = this.offerRepository.create({
      ...payload,
      code: payload.code.trim().toUpperCase(),
      validFrom: new Date(payload.validFrom),
      validTo: new Date(payload.validTo)
    });

    return this.offerRepository.save(offer);
  }

  findAll() {
    const now = new Date();
    return this.offerRepository.find({
      where: {
        isActive: true,
        validFrom: LessThanOrEqual(now),
        validTo: MoreThanOrEqual(now)
      },
      order: {
        validTo: 'ASC'
      }
    });
  }

  findTravelDeals() {
    return this.travelDeals;
  }

  async apply(payload: ApplyOfferDto) {
    const offer = await this.offerRepository.findOne({
      where: {
        code: payload.code.trim().toUpperCase(),
        isActive: true
      }
    });

    if (!offer) {
      throw new BadRequestException('Offer code is invalid');
    }

    const now = new Date();
    if (offer.validFrom > now || offer.validTo < now) {
      throw new BadRequestException('Offer code is expired');
    }

    if (payload.bookingAmount < offer.minBookingAmount) {
      throw new BadRequestException(
        `Minimum booking amount should be ${offer.minBookingAmount}`
      );
    }

    const rawDiscount = (payload.bookingAmount * offer.discountPercent) / 100;
    const discount = Math.min(rawDiscount, offer.maxDiscount);
    const finalAmount = Math.max(payload.bookingAmount - discount, 0);

    return {
      discount,
      finalAmount,
      offer
    };
  }
}
