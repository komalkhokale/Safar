import { RoomEntity } from 'src/core/room/entities/room.entity';
import { CreateHotelDto } from '../dto/create-hotel.dto';

export type SeedRoom = Pick<
  RoomEntity,
  'type' | 'pricePerNight' | 'maxOccupancy' | 'amenities' | 'images' | 'isActive'
> & {
  availableRooms: number;
};

export type SeedHotel = {
  hotel: Omit<CreateHotelDto, 'isActive'>;
  rooms: SeedRoom[];
};

const AMENITIES = ['WiFi', 'Pool', 'Gym', 'Restaurant', 'Parking', 'AC'];
const ROOM_TYPES = ['Standard', 'Deluxe', 'Suite'] as const;

const roomAmenities: Record<(typeof ROOM_TYPES)[number], string[]> = {
  Standard: ['WiFi', 'AC', 'Restaurant'],
  Deluxe: ['WiFi', 'AC', 'Gym', 'Restaurant'],
  Suite: ['WiFi', 'Pool', 'Gym', 'Restaurant', 'Parking', 'AC']
};

function imageUrl(hotelName: string, index: number) {
  return `https://placehold.co/1200x800?text=${encodeURIComponent(
    `${hotelName} ${index}`
  )}`;
}

function rooms(basePrice: number, hotelName: string, availableRooms: number): SeedRoom[] {
  const standardRooms = Math.max(Math.floor(availableRooms * 0.45), 1);
  const deluxeRooms = Math.max(Math.floor(availableRooms * 0.35), 1);
  const suiteRooms = Math.max(availableRooms - standardRooms - deluxeRooms, 1);

  return [
    {
      type: 'Standard',
      pricePerNight: basePrice,
      maxOccupancy: 2,
      amenities: roomAmenities.Standard,
      images: [imageUrl(`${hotelName} Standard Room`, 1)],
      availableRooms: standardRooms,
      isActive: true
    },
    {
      type: 'Deluxe',
      pricePerNight: basePrice + 2500,
      maxOccupancy: 3,
      amenities: roomAmenities.Deluxe,
      images: [imageUrl(`${hotelName} Deluxe Room`, 1)],
      availableRooms: deluxeRooms,
      isActive: true
    },
    {
      type: 'Suite',
      pricePerNight: basePrice + 7000,
      maxOccupancy: 4,
      amenities: roomAmenities.Suite,
      images: [imageUrl(`${hotelName} Suite`, 1)],
      availableRooms: suiteRooms,
      isActive: true
    }
  ];
}

function hotel(params: {
  name: string;
  description: string;
  address: string;
  city: string;
  state: string;
  starRating: 3 | 4 | 5;
  basePrice: number;
  availableRooms: number;
}): SeedHotel {
  return {
    hotel: {
      name: params.name,
      description: params.description,
      address: params.address,
      city: params.city,
      state: params.state,
      country: 'India',
      starRating: params.starRating,
      amenities: AMENITIES,
      images: [1, 2, 3, 4, 5].map((index) => imageUrl(params.name, index))
    },
    rooms: rooms(params.basePrice, params.name, params.availableRooms)
  };
}

export const SEEDED_CITY_KEYS = [
  'mumbai',
  'delhi',
  'goa',
  'bangalore',
  'jaipur',
  'chennai',
  'hyderabad',
  'kolkata'
];

export const CURATED_HOTELS_BY_CITY: Record<string, SeedHotel[]> = {
  mumbai: [
    hotel({
      name: 'Taj Mahal Palace',
      description: 'A landmark Colaba luxury hotel facing the Gateway of India and Mumbai harbour.',
      address: 'Apollo Bandar, Colaba, Mumbai',
      city: 'Mumbai',
      state: 'Maharashtra',
      starRating: 5,
      basePrice: 28500,
      availableRooms: 42
    }),
    hotel({
      name: 'The Oberoi Mumbai',
      description: 'A polished Nariman Point hotel with sea-facing rooms, fine dining, and business amenities.',
      address: 'Nariman Point, Mumbai',
      city: 'Mumbai',
      state: 'Maharashtra',
      starRating: 5,
      basePrice: 22000,
      availableRooms: 38
    }),
    hotel({
      name: 'Trident Nariman Point',
      description: 'A premium Marine Drive stay with harbour views, restaurants, pool, and central access.',
      address: 'Nariman Point, Mumbai',
      city: 'Mumbai',
      state: 'Maharashtra',
      starRating: 5,
      basePrice: 15000,
      availableRooms: 54
    }),
    hotel({
      name: 'ITC Grand Central',
      description: 'A refined Parel hotel with classic architecture, restaurants, wellness spaces, and city access.',
      address: 'Dr Babasaheb Ambedkar Road, Parel, Mumbai',
      city: 'Mumbai',
      state: 'Maharashtra',
      starRating: 5,
      basePrice: 13500,
      availableRooms: 46
    }),
    hotel({
      name: 'Radisson Blu Powai',
      description: 'A comfortable Powai hotel near business districts, lake areas, restaurants, and airport routes.',
      address: 'Saki Vihar Road, Powai, Mumbai',
      city: 'Mumbai',
      state: 'Maharashtra',
      starRating: 4,
      basePrice: 8200,
      availableRooms: 48
    })
  ],
  delhi: [
    hotel({
      name: 'The Imperial',
      description: 'A heritage Connaught Place hotel with colonial-era design, gardens, dining, and spa facilities.',
      address: 'Janpath, Connaught Place, New Delhi',
      city: 'Delhi',
      state: 'Delhi',
      starRating: 5,
      basePrice: 19000,
      availableRooms: 34
    }),
    hotel({
      name: 'Taj Hotel Diplomatic Enclave',
      description: 'A luxury diplomatic district hotel close to embassies, business hubs, and central Delhi landmarks.',
      address: 'Sardar Patel Marg, Diplomatic Enclave, New Delhi',
      city: 'Delhi',
      state: 'Delhi',
      starRating: 5,
      basePrice: 17000,
      availableRooms: 44
    }),
    hotel({
      name: 'ITC Maurya',
      description: 'A landmark Chanakyapuri hotel known for premium rooms, restaurants, meetings, and wellness.',
      address: 'Sardar Patel Marg, Chanakyapuri, New Delhi',
      city: 'Delhi',
      state: 'Delhi',
      starRating: 5,
      basePrice: 16500,
      availableRooms: 50
    }),
    hotel({
      name: 'Hyatt Regency Delhi',
      description: 'A large Bhikaji Cama Place hotel with business facilities, dining, pool, and airport connectivity.',
      address: 'Bhikaji Cama Place, Ring Road, New Delhi',
      city: 'Delhi',
      state: 'Delhi',
      starRating: 5,
      basePrice: 11500,
      availableRooms: 56
    }),
    hotel({
      name: 'Radisson Blu Dwarka',
      description: 'A Dwarka hotel near metro links, airport routes, event spaces, restaurants, and shopping areas.',
      address: 'Sector 13, Dwarka, New Delhi',
      city: 'Delhi',
      state: 'Delhi',
      starRating: 4,
      basePrice: 7200,
      availableRooms: 58
    })
  ],
  goa: [
    hotel({
      name: 'Taj Exotica Resort',
      description: 'A beachfront Benaulim resort with villa-style rooms, gardens, dining, and South Goa leisure.',
      address: 'Benaulim Beach, South Goa',
      city: 'Goa',
      state: 'Goa',
      starRating: 5,
      basePrice: 21000,
      availableRooms: 36
    }),
    hotel({
      name: 'The Leela Goa',
      description: 'A luxury Cavelossim resort set between beach, river, lagoons, golf greens, and tropical gardens.',
      address: 'Mobor, Cavelossim, South Goa',
      city: 'Goa',
      state: 'Goa',
      starRating: 5,
      basePrice: 20500,
      availableRooms: 40
    }),
    hotel({
      name: 'Caravela Beach Resort',
      description: 'A Varca beachfront resort with rooms, villas, dining, pool, gardens, and family-friendly leisure.',
      address: 'Varca Beach, Salcete, Goa',
      city: 'Goa',
      state: 'Goa',
      starRating: 5,
      basePrice: 12500,
      availableRooms: 52
    }),
    hotel({
      name: 'Aloft North Goa',
      description: 'A modern North Goa stay near Candolim and Calangute with lively public spaces and dining.',
      address: 'Candolim, Bardez, North Goa',
      city: 'Goa',
      state: 'Goa',
      starRating: 4,
      basePrice: 7600,
      availableRooms: 48
    }),
    hotel({
      name: 'W Goa',
      description: 'A stylish Vagator Beach resort with sea views, restaurants, poolside spaces, and nightlife access.',
      address: 'Vagator Beach, Bardez, North Goa',
      city: 'Goa',
      state: 'Goa',
      starRating: 5,
      basePrice: 18500,
      availableRooms: 32
    })
  ],
  bangalore: [
    hotel({
      name: 'The Leela Palace',
      description: 'A grand Old Airport Road hotel with palace-inspired architecture, gardens, dining, and business access.',
      address: 'Old Airport Road, Bengaluru',
      city: 'Bangalore',
      state: 'Karnataka',
      starRating: 5,
      basePrice: 18000,
      availableRooms: 42
    }),
    hotel({
      name: 'ITC Gardenia',
      description: 'A luxury central Bengaluru hotel near Residency Road with restaurants, wellness facilities, and suites.',
      address: 'Residency Road, Bengaluru',
      city: 'Bangalore',
      state: 'Karnataka',
      starRating: 5,
      basePrice: 14500,
      availableRooms: 46
    }),
    hotel({
      name: 'Taj West End',
      description: 'A heritage Race Course Road hotel with gardens, colonial-style rooms, dining, and city connectivity.',
      address: 'Race Course Road, Bengaluru',
      city: 'Bangalore',
      state: 'Karnataka',
      starRating: 5,
      basePrice: 15500,
      availableRooms: 38
    }),
    hotel({
      name: 'Sheraton Grand',
      description: 'A Brigade Gateway hotel near Orion Mall and business areas with dining, pool, and event spaces.',
      address: 'Brigade Gateway, Rajajinagar, Bengaluru',
      city: 'Bangalore',
      state: 'Karnataka',
      starRating: 5,
      basePrice: 12000,
      availableRooms: 52
    }),
    hotel({
      name: 'Conrad Bengaluru',
      description: 'A central Ulsoor hotel with lake views, modern rooms, restaurants, wellness, and business facilities.',
      address: 'Kensington Road, Ulsoor, Bengaluru',
      city: 'Bangalore',
      state: 'Karnataka',
      starRating: 5,
      basePrice: 13500,
      availableRooms: 48
    })
  ],
  jaipur: [
    hotel({
      name: 'Rambagh Palace',
      description: 'A former royal residence on Bhawani Singh Road with palace rooms, lawns, dining, and heritage service.',
      address: 'Bhawani Singh Road, Jaipur',
      city: 'Jaipur',
      state: 'Rajasthan',
      starRating: 5,
      basePrice: 36000,
      availableRooms: 24
    }),
    hotel({
      name: 'ITC Rajputana',
      description: 'A premium Jaipur Railway Station area hotel with Rajasthani design, restaurants, pool, and spa.',
      address: 'Palace Road, Gopalbari, Jaipur',
      city: 'Jaipur',
      state: 'Rajasthan',
      starRating: 5,
      basePrice: 9500,
      availableRooms: 54
    }),
    hotel({
      name: 'Taj Jai Mahal Palace',
      description: 'A heritage palace hotel on Jacob Road with landscaped gardens, rooms, restaurants, and pool.',
      address: 'Jacob Road, Civil Lines, Jaipur',
      city: 'Jaipur',
      state: 'Rajasthan',
      starRating: 5,
      basePrice: 21000,
      availableRooms: 34
    }),
    hotel({
      name: 'Hilton Jaipur',
      description: 'A city hotel near Civil Lines with contemporary rooms, rooftop dining, pool, and business access.',
      address: 'Hawa Sadak, Civil Lines, Jaipur',
      city: 'Jaipur',
      state: 'Rajasthan',
      starRating: 5,
      basePrice: 7800,
      availableRooms: 58
    }),
    hotel({
      name: 'Fairmont Jaipur',
      description: 'A Kukas luxury resort near Amer with palace-style architecture, large rooms, dining, and events.',
      address: 'Kukas, Jaipur',
      city: 'Jaipur',
      state: 'Rajasthan',
      starRating: 5,
      basePrice: 15500,
      availableRooms: 44
    })
  ],
  chennai: [
    hotel({
      name: 'ITC Grand Chola',
      description: 'A landmark Guindy hotel with grand rooms, acclaimed restaurants, wellness spaces, and business access.',
      address: 'Mount Road, Guindy, Chennai',
      city: 'Chennai',
      state: 'Tamil Nadu',
      starRating: 5,
      basePrice: 12500,
      availableRooms: 62
    }),
    hotel({
      name: 'Taj Coromandel',
      description: 'A classic Nungambakkam hotel with elegant rooms, restaurants, pool, and central Chennai access.',
      address: 'Mahatma Gandhi Road, Nungambakkam, Chennai',
      city: 'Chennai',
      state: 'Tamil Nadu',
      starRating: 5,
      basePrice: 11500,
      availableRooms: 48
    }),
    hotel({
      name: 'The Leela Palace Chennai',
      description: 'A seafront MRC Nagar hotel with Bay of Bengal views, dining, pool, spa, and premium rooms.',
      address: 'MRC Nagar, Chennai',
      city: 'Chennai',
      state: 'Tamil Nadu',
      starRating: 5,
      basePrice: 14500,
      availableRooms: 46
    }),
    hotel({
      name: 'Hyatt Regency Chennai',
      description: 'A Teynampet hotel on Anna Salai with business facilities, restaurants, pool, and metro access.',
      address: 'Anna Salai, Teynampet, Chennai',
      city: 'Chennai',
      state: 'Tamil Nadu',
      starRating: 5,
      basePrice: 8500,
      availableRooms: 56
    }),
    hotel({
      name: 'Radisson Blu Chennai',
      description: 'A GST Road hotel close to the airport with dining, wellness facilities, parking, and meeting spaces.',
      address: 'GST Road, St Thomas Mount, Chennai',
      city: 'Chennai',
      state: 'Tamil Nadu',
      starRating: 4,
      basePrice: 7200,
      availableRooms: 52
    })
  ],
  hyderabad: [
    hotel({
      name: 'Taj Falaknuma Palace',
      description: 'A restored palace hotel above Hyderabad with grand rooms, fine dining, gardens, and heritage tours.',
      address: 'Falaknuma, Hyderabad',
      city: 'Hyderabad',
      state: 'Telangana',
      starRating: 5,
      basePrice: 32000,
      availableRooms: 26
    }),
    hotel({
      name: 'ITC Kohenur',
      description: 'A HITEC City luxury hotel with lake views, large rooms, restaurants, wellness, and business access.',
      address: 'Knowledge City, HITEC City, Hyderabad',
      city: 'Hyderabad',
      state: 'Telangana',
      starRating: 5,
      basePrice: 13000,
      availableRooms: 50
    }),
    hotel({
      name: 'Marriott Hyderabad',
      description: 'A Tank Bund area hotel overlooking Hussain Sagar with rooms, dining, pool, and event spaces.',
      address: 'Tank Bund Road, Hyderabad',
      city: 'Hyderabad',
      state: 'Telangana',
      starRating: 5,
      basePrice: 9500,
      availableRooms: 52
    }),
    hotel({
      name: 'Novotel Hyderabad',
      description: 'A HICC hotel near HITEC City with large rooms, pool, restaurants, and convention access.',
      address: 'Near HICC, HITEC City, Hyderabad',
      city: 'Hyderabad',
      state: 'Telangana',
      starRating: 5,
      basePrice: 7800,
      availableRooms: 60
    }),
    hotel({
      name: 'Park Hyatt Hyderabad',
      description: 'A Banjara Hills hotel with contemporary rooms, dining, spa, pool, and upscale city access.',
      address: 'Road No. 2, Banjara Hills, Hyderabad',
      city: 'Hyderabad',
      state: 'Telangana',
      starRating: 5,
      basePrice: 13500,
      availableRooms: 44
    })
  ],
  kolkata: [
    hotel({
      name: 'Taj Bengal',
      description: 'An Alipore luxury hotel near cultural landmarks with classic rooms, dining, pool, and gardens.',
      address: 'Belvedere Road, Alipore, Kolkata',
      city: 'Kolkata',
      state: 'West Bengal',
      starRating: 5,
      basePrice: 10500,
      availableRooms: 44
    }),
    hotel({
      name: 'ITC Royal Bengal',
      description: 'A luxury EM Bypass hotel with large rooms, restaurants, wellness spaces, and event facilities.',
      address: 'JBS Haldane Avenue, EM Bypass, Kolkata',
      city: 'Kolkata',
      state: 'West Bengal',
      starRating: 5,
      basePrice: 11200,
      availableRooms: 58
    }),
    hotel({
      name: 'Oberoi Grand',
      description: 'A heritage Chowringhee hotel near New Market with grand rooms, restaurants, pool, and gardens.',
      address: 'Jawaharlal Nehru Road, Esplanade, Kolkata',
      city: 'Kolkata',
      state: 'West Bengal',
      starRating: 5,
      basePrice: 12000,
      availableRooms: 36
    }),
    hotel({
      name: 'Hyatt Regency Kolkata',
      description: 'A Salt Lake hotel with spacious rooms, pool, restaurants, business facilities, and metro access.',
      address: 'JA-1, Sector III, Salt Lake City, Kolkata',
      city: 'Kolkata',
      state: 'West Bengal',
      starRating: 5,
      basePrice: 7800,
      availableRooms: 54
    }),
    hotel({
      name: 'Novotel Kolkata',
      description: 'A New Town hotel close to offices, malls, and the airport with modern rooms and reliable dining.',
      address: 'CF Block, New Town, Kolkata',
      city: 'Kolkata',
      state: 'West Bengal',
      starRating: 5,
      basePrice: 7200,
      availableRooms: 60
    })
  ]
};
