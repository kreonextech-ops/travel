export type RegionKey =
  | 'All Regions'
  | 'Darjeeling'
  | 'Kalimpong'
  | 'Sandakphu'
  | 'Dooars'
  | 'Sikkim'
  | 'Meghalaya';

export type PlaceKey =
  | 'All Places'
  | 'Sittong'
  | 'Jogighat'
  | 'Lamahatta'
  | 'Risheerhat'
  | 'Darjeeling (2 Min Mall Road)'
  | 'Darjeeling (10 Min Mall Road)'
  | 'Charkhol'
  | 'Pabong Valley'
  | 'Sandakphu'
  | 'Majua'
  | 'Bijanbari'
  | 'Sukhiapokhri'
  | 'Gangtok'
  | 'Gorumara (Dooars)'
  | 'Jaldapara'
  | 'Majestic Meghalaya';

export interface TravelPackage {
  id: string;
  title: string;
  subtitle: string;
  region: Exclude<RegionKey, 'All Regions'>;
  location: string;
  badge: string;
  heroImage: string;
  gallery: string[];
  description: string;
  highlights: string[];
  inclusions: string[];
  bestSeason: string;
  style: 'Homestay' | 'Trek' | 'River & Forest' | 'Heritage & Glamping';
}

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  place: string;
  placeKey: Exclude<PlaceKey, 'All Places'>;
  category: 'All' | 'Mountains' | 'Homestays' | 'Forest & River';
  caption: string;
}

export interface TravelFormCategory {
  id: string;
  tag: string;
  title: string;
  description: string;
  image: string;
  filterStyle: TravelPackage['style'] | 'All';
}

export const COMPANY_INFO = {
  name: 'Destination Packers',
  tagline: 'Hidden Offbeats of the Eastern Himalayas & Beyond',
  slogan: 'Your every footprint makes lasting memories.',
  owner: 'Sujoy Ghosh',
  phoneDisplay: '+91 93827 31974',
  phoneRaw: '919382731974',
  email: 'hello@destinationpackers.com',
  hours: 'Mon – Sun: 7:00 AM – 9:30 PM',
  offices: [
    {
      name: 'Siliguri Office',
      tag: 'Main Office',
      address: 'Shivmandir, Siliguri (Dist. Darjeeling), West Bengal',
      details: 'Trip planning, homestay bookings, and Bagdogra / NJP pickup support.',
    },
  ],
  regionsCovered: [
    'Darjeeling',
    'Kalimpong',
    'Sandakphu',
    'Dooars',
    'Sikkim',
    'Meghalaya',
  ],
};

const makeGalleryList = (slug: string, count: number): string[] =>
  Array.from({ length: count }, (_, idx) => `/images/places/${slug}/${String(idx + 1).padStart(2, '0')}.jpeg`);

export const TRAVEL_FORMS: TravelFormCategory[] = [
  {
    id: 'homestays',
    tag: 'Slow Stays',
    title: 'Hidden Forest Homestays',
    description: 'Pine-clad hamlets, organic village kitchens, and warm Himalayan hospitality.',
    image: '/images/places/charkhol/01.jpeg',
    filterStyle: 'Homestay',
  },
  {
    id: 'treks',
    tag: 'High Altitude',
    title: 'Ridge Treks & Sandakphu',
    description: 'Sleeping Buddha vistas, cloud-kissed ridges, and iconic Land Rover routes.',
    image: '/images/places/sandakphu/01.jpeg',
    filterStyle: 'Trek',
  },
  {
    id: 'river',
    tag: 'Forest & Wildlife',
    title: 'Dooars Jungles & River Valleys',
    description: 'Gorumara & Jaldapara forest resorts, mountain streams, and wildlife trails.',
    image: '/images/places/gorumara/01.jpeg',
    filterStyle: 'River & Forest',
  },
  {
    id: 'glamping',
    tag: 'Estates & Suites',
    title: 'Hill Retreats & Meghalaya',
    description: 'Mall Road boutique stays, Gangtok suites, and emerald Meghalaya landscapes.',
    image: '/images/places/meghalaya/01.jpeg',
    filterStyle: 'Heritage & Glamping',
  },
];

export const TRAVEL_PACKAGES: TravelPackage[] = [
  {
    id: 'sandakphu-ridge',
    title: 'Sandakphu Sleeping Buddha Trail',
    subtitle: 'Iconic Land Rover ridge expedition & Singalila alpine vistas',
    region: 'Sandakphu',
    location: 'Sandakphu, Singalila Ridge',
    badge: 'Most Iconic Route',
    heroImage: '/images/places/sandakphu/01.jpeg',
    gallery: makeGalleryList('sandakphu', 8),
    description:
      'Stand along the Indo-Nepal ridge facing Everest, Kanchenjunga, Lhotse, and Makalu. Travel by vintage Land Rover or trek the classic Singalila trail.',
    highlights: [
      '180° Sleeping Buddha Panorama at Dawn',
      'Vintage Land Rover Ridge Expedition',
      'Tumling, Kalipokhri & Bikheybhanjang',
      'Cozy High-Altitude Mountain Lodges',
    ],
    inclusions: ['Singalila Permits', 'Land Rover / Trek Support', 'All Meals & Hot Water', 'Local Guide'],
    bestSeason: 'Mar – May & Oct – Dec',
    style: 'Trek',
  },
  {
    id: 'majua-sandakphu',
    title: 'Majua — A Step Towards Sandakphu',
    subtitle: 'Peaceful Singalila foothill hamlet, waterfalls & glamping stays',
    region: 'Sandakphu',
    location: 'Majua, Towards Sandakphu',
    badge: 'Offbeat Gateway',
    heroImage: '/images/places/majua/01.jpeg',
    gallery: makeGalleryList('majua', 5),
    description:
      'Nestled along the quiet approach to Sandakphu, Majua offers serene forest trails, terraced village life, and cozy mountain stays away from crowds.',
    highlights: [
      'Quiet Foothill Village En Route to Sandakphu',
      'Forest Waterfall & Cardamom Trail Walks',
      'Warm Village Homestays & Local Cuisine',
      'Easy Access to Manebhanjan',
    ],
    inclusions: ['Homestay / Glamping Stay', 'All Meals Included', 'NJP / IXB Transfers', 'Local Trail Guide'],
    bestSeason: 'Oct – May',
    style: 'Trek',
  },
  {
    id: 'bijanbari-offbeat',
    title: 'Bijanbari — Hidden River Valley',
    subtitle: 'Quiet Himalayan village stays, streams & offbeat Darjeeling charm',
    region: 'Darjeeling',
    location: 'Bijanbari, Darjeeling Offbeat',
    badge: 'Hidden Valley',
    heroImage: '/images/places/bijanbari/01.jpeg',
    gallery: makeGalleryList('bijanbari', 5),
    description:
      'Tucked in a lush river valley below Darjeeling, Bijanbari offers peaceful village walks, clear mountain streams, and warm family-run homestays.',
    highlights: [
      'Rangeet Valley & Riverside Walks',
      'Quiet Village Homestays & Local Meals',
      'Scenic Offbeat Drive from Darjeeling',
      'Unhurried Mountain Morning Views',
    ],
    inclusions: ['Homestay Accommodation', 'All Daily Meals', 'Private Cab Transfers', 'Local Village Guide'],
    bestSeason: 'Oct – May',
    style: 'Homestay',
  },
  {
    id: 'sukhiapokhri-gateway',
    title: 'Sukhiapokhri & Jorpokhri Highlands',
    subtitle: 'Misty pine ridges, cloud-sea balconies & Sandakphu base',
    region: 'Sandakphu',
    location: 'Sukhiapokhri, Darjeeling Hills',
    badge: 'Above The Clouds',
    heroImage: '/images/places/sukhiapokhri/01.jpeg',
    gallery: makeGalleryList('sukhiapokhri', 6),
    description:
      'Base yourself in misty Sukhiapokhri—gateway to Jorpokhri, Mirik, and Sandakphu. Wake up to drifting clouds and warm pine-finished mountain rooms.',
    highlights: [
      'Jorpokhri Twin Lakes & Pine Walks',
      'Cloud-Sea Views from Hillside Balconies',
      'Gateway to Manebhanjan & Sandakphu',
      'Warm Timber-Finished Mountain Stays',
    ],
    inclusions: ['Mountain Homestay', 'Breakfast & Dinner', 'Private SUV Transfers', 'Sightseeing Support'],
    bestSeason: 'Oct – May',
    style: 'Homestay',
  },
  {
    id: 'sittong-orchards',
    title: 'Sittong Orange Orchards & Ahaldara',
    subtitle: 'Mandarin groves, Namthing Pokhri & Mahaldhiram tea trails',
    region: 'Darjeeling',
    location: 'Sittong, Kurseong Hills',
    badge: 'Winter Orange Season',
    heroImage: '/images/places/sittong/01.jpeg',
    gallery: makeGalleryList('sittong', 10),
    description:
      'Tucked in the Kurseong foothills, Sittong turns golden with organic mandarin orchards every winter. Enjoy A-frame cottages, misty valleys, and Ahaldara sunrises.',
    highlights: [
      'Ahaldara 360° Kanchenjunga Sunrise Viewpoint',
      'Namthing Pokhri Himalayan Salamander Lake',
      'Mahaldhiram Tea Garden & Orange Orchards',
      'Cozy Village Homestays & Bonfires',
    ],
    inclusions: ['All Homestay Meals', 'Orchard Walk', 'Private Cab Pickup (NJP/IXB)', 'Evening Bonfire'],
    bestSeason: 'Oct – Mar',
    style: 'Homestay',
  },
  {
    id: 'jogighat-hidden-gem',
    title: 'Jogighat — Hidden Gem of Darjeeling',
    subtitle: 'Riyong river crossing, bamboo bridges & tranquil valley stays',
    region: 'Darjeeling',
    location: 'Jogighat, Darjeeling Offbeat',
    badge: 'Hidden Gem',
    heroImage: '/images/places/jogighat/01.jpeg',
    gallery: makeGalleryList('jogighat', 7),
    description:
      'Cross the iconic river bridge at Jogighat into a peaceful valley surrounded by lush forests, clear mountain streams, and warm local homestays.',
    highlights: [
      'Jogighat River & Suspension Bridge',
      'Riverside Walks & Birdwatching',
      'Easy Pairing with Sittong & Mongpu',
      'Home-Cooked Organic Village Meals',
    ],
    inclusions: ['Riverside Homestay', 'All Daily Meals', 'Private Cab Transfers', 'Local Village Guide'],
    bestSeason: 'Oct – May',
    style: 'River & Forest',
  },
  {
    id: 'lamahatta-pine',
    title: 'Lamahatta Sacred Pine & Kanchenjunga',
    subtitle: 'Prayer-flag pine park, mountain lakes & snow-peak views',
    region: 'Darjeeling',
    location: 'Lamahatta, Darjeeling',
    badge: 'Pine & Peaks',
    heroImage: '/images/places/lamahatta/01.jpeg',
    gallery: makeGalleryList('lamahatta', 7),
    description:
      'Walk beneath towering dhupi pines draped in Tibetan prayer flags and wake up to crystal-clear views of Mt. Kanchenjunga from serene hillside cottages.',
    highlights: [
      'Lamahatta Eco Park & Sacred Pond',
      'Kanchenjunga Sunrise & Night Views',
      'Takdah & Tinchuley Tea Estate Drives',
      'Peaceful Garden Homestays',
    ],
    inclusions: ['Boutique Homestay', 'Breakfast & Dinner', 'Private Sightseeing Cab', 'Local Guide'],
    bestSeason: 'Year-Round',
    style: 'Homestay',
  },
  {
    id: 'risheerhat-offbeat',
    title: 'Risheerhat — Darjeeling Offbeat',
    subtitle: 'Quiet tea-slope hamlets, valley views & soulful mountain stays',
    region: 'Darjeeling',
    location: 'Risheerhat, Darjeeling Offbeat',
    badge: 'Offbeat Darjeeling',
    heroImage: '/images/places/risheerhat/01.jpeg',
    gallery: makeGalleryList('risheerhat', 12),
    description:
      'A peaceful offbeat retreat away from Darjeeling’s busy streets, surrounded by lush tea slopes, chirping birds, and warm family-run cottages.',
    highlights: [
      'Scenic Tea-Slope Morning Walks',
      'Panoramic Valley & Mountain Views',
      'Authentic Nepali & Himalayan Meals',
      'Unhurried Offbeat Village Atmosphere',
    ],
    inclusions: ['Homestay Accommodation', '4 Daily Meals', 'NJP / IXB Transfers', 'Local Escort'],
    bestSeason: 'Oct – Jun',
    style: 'Homestay',
  },
  {
    id: 'darjeeling-mall-2min',
    title: 'Darjeeling Heritage Stay (2 Min from Mall)',
    subtitle: 'Prime heritage comfort steps away from Chowrasta & Mall Road',
    region: 'Darjeeling',
    location: '2 Min Walk from Mall Road, Darjeeling',
    badge: 'Prime Location',
    heroImage: '/images/places/darjeeling-mall-2min/01.jpeg',
    gallery: makeGalleryList('darjeeling-mall-2min', 4),
    description:
      'Enjoy effortless access to Chowrasta, heritage bakeries, and Mall Road evening strolls from a cozy, well-appointed Darjeeling stay just two minutes away.',
    highlights: [
      '2-Minute Walk to Mall Road & Chowrasta',
      'Warm Timber Interiors & Mountain Light',
      'Easy Access to Toy Train & Observatory Hill',
      'Ideal for Families & Short Escapes',
    ],
    inclusions: ['Boutique Room Stay', 'Breakfast & Dinner', 'Private NJP / IXB Pickup', 'Sightseeing Cab'],
    bestSeason: 'Year-Round',
    style: 'Heritage & Glamping',
  },
  {
    id: 'darjeeling-mall-10min',
    title: 'Darjeeling Quiet Retreat (10 Min from Mall)',
    subtitle: 'Peaceful hillside rooms with panoramic views near Mall Road',
    region: 'Darjeeling',
    location: '10 Min Walk from Mall Road, Darjeeling',
    badge: 'Scenic & Quiet',
    heroImage: '/images/places/darjeeling-mall-10min/01.jpeg',
    gallery: makeGalleryList('darjeeling-mall-10min', 6),
    description:
      'Just a short 10-minute walk from Mall Road yet tucked into a quieter hillside pocket with sweeping views, sunlit rooms, and warm hospitality.',
    highlights: [
      '10-Minute Walk to Mall Road',
      'Quieter Hillside Views & Crisp Air',
      'Tiger Hill & Batasia Loop Day Trips',
      'Comfortable Family-Friendly Rooms',
    ],
    inclusions: ['Boutique Stay', 'Breakfast & Dinner', 'Dedicated Cab Transfers', 'Local Sightseeing'],
    bestSeason: 'Year-Round',
    style: 'Heritage & Glamping',
  },
  {
    id: 'charkhol-kalimpong',
    title: 'Charkhol Ridge & Kanchenjunga Vista',
    subtitle: 'Pine-fringed hilltops, flower gardens & 180° snow-peak views',
    region: 'Kalimpong',
    location: 'Charkhol, Kalimpong',
    badge: 'Kalimpong Ridge',
    heroImage: '/images/places/charkhol/01.jpeg',
    gallery: makeGalleryList('charkhol', 9),
    description:
      'Perched on a breezy Kalimpong ridge, Charkhol offers unobstructed views of Mt. Kanchenjunga, colourful roadside cottages, and quiet pine trails.',
    highlights: [
      'Direct Kanchenjunga Views from Cottages',
      'Loleygaon & Kafer Village Detours',
      'Pine Forest Birdwatching Walks',
      'Warm Village Hospitality & Bonfires',
    ],
    inclusions: ['Ridge Cottage Stay', 'All Daily Meals', 'Private Cab Transfers', 'Local Guide'],
    bestSeason: 'Oct – May',
    style: 'Homestay',
  },
  {
    id: 'pabong-valley-kalimpong',
    title: 'Pabong — Hidden Gem of Kalimpong',
    subtitle: 'Moonlit hillside cottages, panoramic valley dining & Neora edge',
    region: 'Kalimpong',
    location: 'Pabong Valley, Kalimpong',
    badge: 'Hidden Gem of Kalimpong',
    heroImage: '/images/places/pabong-valley/01.jpeg',
    gallery: makeGalleryList('pabong-valley', 6),
    description:
      'A serene offbeat hamlet in Kalimpong overlooking lush green valleys and distant Himalayan ridges, with glass-walled valley dining and Neora edge trails.',
    highlights: [
      'Panoramic Valley-View Dining & Terrace',
      'Moonlit Ridge Cottages & Starlit Skies',
      'Neora Valley Forest & Birding Trails',
      'Charkhol & Loleygaon Scenic Circuits',
    ],
    inclusions: ['Hillside Cottage Stay', '4 Daily Meals', 'Dedicated Cab Transfer', 'Local Guide'],
    bestSeason: 'Oct – Jun',
    style: 'Homestay',
  },
  {
    id: 'gangtok-sikkim',
    title: 'Gangtok & East Sikkim Escapes',
    subtitle: 'Hillside boutique stays, monastery trails & Tsomgo excursions',
    region: 'Sikkim',
    location: 'Gangtok, Sikkim',
    badge: 'Sikkim Classic',
    heroImage: '/images/places/gangtok/01.jpeg',
    gallery: makeGalleryList('gangtok', 6),
    description:
      'Discover Sikkim’s vibrant capital from charming hillside cottages—perfect for exploring Rumtek Monastery, MG Marg, and high-altitude Tsomgo Lake.',
    highlights: [
      'Tsomgo Lake & Nathula Pass Excursions',
      'Rumtek Monastery & Tashi Viewpoint',
      'Charming Sloping-Roof Hill Stays',
      'Seamless NJP / Bagdogra Transfers',
    ],
    inclusions: ['Boutique Hill Stay', 'Breakfast & Dinner', 'Private SUV Throughout', 'Sikkim Permit Support'],
    bestSeason: 'Mar – Jun & Oct – Dec',
    style: 'Heritage & Glamping',
  },
  {
    id: 'gorumara-dooars',
    title: 'Gorumara National Park, Dooars',
    subtitle: 'Sal forest resorts, Murti riverside & one-horned rhino safaris',
    region: 'Dooars',
    location: 'Gorumara National Park, Dooars',
    badge: 'Wildlife & Forest',
    heroImage: '/images/places/gorumara/01.jpeg',
    gallery: makeGalleryList('gorumara', 9),
    description:
      'Wake up to birdsong in lush Dooars tea and forest country. Experience Gorumara jeep safaris, Murti riverbanks, and cozy garden cottages.',
    highlights: [
      'Gorumara Watchtower & Jeep Safari',
      'Murti Riverbank & Chapramari Forest',
      'Samsing, Suntalekhola & Rocky Island Detours',
      'Spacious Lawn-Facing Jungle Cottages',
    ],
    inclusions: ['Forest Resort Stay', 'All Meals Included', 'Safari Permit Assistance', 'NJP / IXB Transfers'],
    bestSeason: 'Oct – Jun',
    style: 'River & Forest',
  },
  {
    id: 'jaldapara-dooars',
    title: 'Jaldapara Wildlife & Hollong Retreat',
    subtitle: 'Elephant-grass grasslands, Hollong river & rhino habitat',
    region: 'Dooars',
    location: 'Jaldapara, Dooars',
    badge: 'Dooars Safari',
    heroImage: '/images/places/jaldapara/01.jpeg',
    gallery: makeGalleryList('jaldapara', 5),
    description:
      'Explore the Eastern Dooars grasslands of Jaldapara—home to the Indian one-horned rhinoceros, wild elephants, and peaceful forest-edge lodges.',
    highlights: [
      'Jaldapara Morning Jeep / Elephant Safari',
      'Chilapata Forest & Buxa Tiger Reserve Detour',
      'Phuentsholing Border Day Excursion',
      'Peaceful Nature Lodge Stays',
    ],
    inclusions: ['Jungle Lodge Stay', 'Breakfast & Dinner', 'Private Cab Transfers', 'Safari Coordination'],
    bestSeason: 'Oct – May',
    style: 'River & Forest',
  },
  {
    id: 'majestic-meghalaya',
    title: 'Majestic Meghalaya — Clouds & Cascades',
    subtitle: 'Umiam waters, Cherrapunji canyons, Dawki & living root bridges',
    region: 'Meghalaya',
    location: 'Shillong, Cherrapunji & Dawki',
    badge: 'Northeast Special',
    heroImage: '/images/places/meghalaya/01.jpeg',
    gallery: makeGalleryList('meghalaya', 9),
    description:
      'Journey across the Abode of Clouds from emerald lakes and misty pine hills to Nongriat’s living root bridges, roaring waterfalls, and crystal-clear Dawki.',
    highlights: [
      'Umiam Lake & Laitlum Canyon Panoramas',
      'Nongriat Double-Decker Living Root Bridge',
      'Shnongpdeng & Dawki Crystal River Boating',
      'Nohkalikai & Wei Sawdong Waterfalls',
    ],
    inclusions: ['Boutique Hill Stays', 'Guwahati Airport Pickup/Drop', 'Breakfast & Camp Meals', 'Local Trail Guide'],
    bestSeason: 'Oct – May',
    style: 'Heritage & Glamping',
  },
];

const buildPlacePhotos = (
  placeKey: Exclude<PlaceKey, 'All Places'>,
  place: string,
  slug: string,
  count: number,
  category: GalleryPhoto['category'],
  caption: string
): GalleryPhoto[] =>
  Array.from({ length: count }, (_, idx) => {
    const num = String(idx + 1).padStart(2, '0');
    return {
      id: `${slug}-${num}`,
      src: `/images/places/${slug}/${num}.jpeg`,
      title: `${placeKey} — View ${idx + 1}`,
      place,
      placeKey,
      category,
      caption,
    };
  });

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  ...buildPlacePhotos(
    'Sandakphu',
    'Sandakphu, Singalila Ridge',
    'sandakphu',
    8,
    'Mountains',
    'Iconic Land Rover ridges and high-altitude Sleeping Buddha vistas at Sandakphu.'
  ),
  ...buildPlacePhotos(
    'Majua',
    'Majua — A Step Towards Sandakphu',
    'majua',
    5,
    'Homestays',
    'Peaceful foothill village stays and forest trails on the way to Sandakphu.'
  ),
  ...buildPlacePhotos(
    'Bijanbari',
    'Bijanbari, Darjeeling Offbeat',
    'bijanbari',
    5,
    'Homestays',
    'Quiet river valley cottages and serene village stays in Bijanbari.'
  ),
  ...buildPlacePhotos(
    'Sukhiapokhri',
    'Sukhiapokhri, Darjeeling Hills',
    'sukhiapokhri',
    6,
    'Mountains',
    'Misty pine ridges, cloud-sea balconies, and mountain stays in Sukhiapokhri.'
  ),
  ...buildPlacePhotos(
    'Sittong',
    'Sittong, Kurseong Hills',
    'sittong',
    10,
    'Homestays',
    'Mandarin orchards, cozy cottages, and sunrise hills in Sittong.'
  ),
  ...buildPlacePhotos(
    'Jogighat',
    'Jogighat, Hidden Gem Darjeeling',
    'jogighat',
    7,
    'Forest & River',
    'Riyong river crossings, tranquil bamboo bridges, and valley homestays in Jogighat.'
  ),
  ...buildPlacePhotos(
    'Lamahatta',
    'Lamahatta, Darjeeling',
    'lamahatta',
    7,
    'Mountains',
    'Sacred pine forests and crisp Kanchenjunga panoramas from Lamahatta.'
  ),
  ...buildPlacePhotos(
    'Risheerhat',
    'Risheerhat, Darjeeling Offbeat',
    'risheerhat',
    12,
    'Homestays',
    'Tea-slope views and quiet offbeat cottages in Risheerhat, Darjeeling.'
  ),
  ...buildPlacePhotos(
    'Darjeeling (2 Min Mall Road)',
    '2 Min Walk from Mall Road, Darjeeling',
    'darjeeling-mall-2min',
    4,
    'Homestays',
    'Cozy heritage rooms just a 2-minute walk from Darjeeling Mall Road.'
  ),
  ...buildPlacePhotos(
    'Darjeeling (10 Min Mall Road)',
    '10 Min Walk from Mall Road, Darjeeling',
    'darjeeling-mall-10min',
    6,
    'Homestays',
    'Quiet hillside rooms 10 minutes on foot from Darjeeling Mall Road.'
  ),
  ...buildPlacePhotos(
    'Charkhol',
    'Charkhol, Kalimpong',
    'charkhol',
    9,
    'Mountains',
    'Breezy Kalimpong ridge cottages with clear Kanchenjunga views in Charkhol.'
  ),
  ...buildPlacePhotos(
    'Pabong Valley',
    'Pabong, Hidden Gem Kalimpong',
    'pabong-valley',
    6,
    'Mountains',
    'Moonlit cottages and green valley panoramas in Pabong, Kalimpong.'
  ),
  ...buildPlacePhotos(
    'Gangtok',
    'Gangtok, Sikkim',
    'gangtok',
    6,
    'Homestays',
    'Charming hillside stays and East Sikkim escapes in Gangtok.'
  ),
  ...buildPlacePhotos(
    'Gorumara (Dooars)',
    'Gorumara National Park, Dooars',
    'gorumara',
    9,
    'Forest & River',
    'Lush sal forests, garden cottages, and wildlife safaris in Gorumara, Dooars.'
  ),
  ...buildPlacePhotos(
    'Jaldapara',
    'Jaldapara, Dooars',
    'jaldapara',
    5,
    'Forest & River',
    'Grassland safaris and peaceful nature lodges in Jaldapara, Dooars.'
  ),
  ...buildPlacePhotos(
    'Majestic Meghalaya',
    'Majestic Meghalaya',
    'meghalaya',
    9,
    'Mountains',
    'Emerald lakes, misty hills, waterfalls, and living root bridges across Meghalaya.'
  ),
];

export const TRANSIT_ROUTES = [
  { from: 'IXB (Bagdogra)', to: 'Sittong, Jogighat & Risheerhat', via: 'Via Rohini & Kurseong Ridge', time: '~2.5 Hours' },
  { from: 'NJP Railway Station', to: 'Darjeeling, Lamahatta & Sukhiapokhri', via: 'Via Sonada & Jorebungalow', time: '~3.0 Hours' },
  { from: 'Siliguri Basecamp', to: 'Charkhol & Pabong (Kalimpong)', via: 'Via Kalimpong & Loleygaon', time: '~3.5 Hours' },
  { from: 'Siliguri Basecamp', to: 'Gorumara & Jaldapara (Dooars)', via: 'Via Sevoke Coronation Bridge', time: '~2.0 – 3.5 Hours' },
];

export interface VideoReview {
  id: string;
  title: string;
  trip: string;
  thumbnail: string;
  facebookUrl: string;
  isPost?: boolean;
}

export const VIDEO_REVIEWS: VideoReview[] = [
  {
    id: 'vid-01',
    title: 'Sukhiapokhri Client Feedback',
    trip: 'Facebook Video Review · Sukhiapokhri',
    thumbnail: '/images/places/sukhiapokhri/01.jpeg',
    facebookUrl: 'https://www.facebook.com/share/v/1HuT7817kr/',
  },
  {
    id: 'vid-02',
    title: 'Silk Route & Gangtok Tour Review',
    trip: 'Facebook Client Review Post',
    thumbnail: '/images/places/gangtok/01.jpeg',
    facebookUrl: 'https://www.facebook.com/share/p/1FXVYzwfQ9/',
    isPost: true,
  },
  {
    id: 'vid-03',
    title: '5-Day Sikkim Trip Client Review',
    trip: 'Facebook Client Review Post',
    thumbnail: '/images/places/gangtok/02.jpeg',
    facebookUrl: 'https://www.facebook.com/share/p/1FnL5KXZRH/',
    isPost: true,
  },
  {
    id: 'vid-04',
    title: 'Happy Guests from Kalimpong',
    trip: 'Facebook Video Story · Kalimpong',
    thumbnail: '/images/places/charkhol/01.jpeg',
    facebookUrl: 'https://www.facebook.com/share/v/1WZxWuf64v/',
  },
  {
    id: 'vid-05',
    title: 'Sittong Group Tour Guest Feedback',
    trip: 'Facebook Video Story · Sittong',
    thumbnail: '/images/places/sittong/01.jpeg',
    facebookUrl: 'https://www.facebook.com/share/v/1JcrPf6hhZ/',
  },
  {
    id: 'vid-06',
    title: 'Pabong, Kalimpong — 6N / 7D Tour Feedback',
    trip: 'Facebook Video Story · Kalimpong',
    thumbnail: '/images/places/pabong-valley/01.jpeg',
    facebookUrl: 'https://www.facebook.com/share/v/1CjyeFwxY6/',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'Destination Packers is really good, homely behaviour with good food and good accommodation, thanks to the owner of Destination Packers, see you soon again.',
    author: 'Chettri Avinan',
    trip: 'Verified Facebook Recommendation',
    date: '28 Nov 2025',
  },
  {
    quote:
      'Destination Packers made my vacation unforgettable! Everything was taken care of, from accommodations to food. The staff went above and beyond to ensure that I had a comfortable stay. Highly recommended!',
    author: 'Sayanika Bose',
    trip: 'Verified Facebook Recommendation',
    date: '20 Apr 2023',
  },
  {
    quote:
      'We are enjoying a lot, arrangements, food and lodging quality was too good, and also the behavior was too good, please go with Destination Packers and create lots of memories ❤️',
    author: 'Sidharth Dutta Chowdhury',
    trip: 'Verified Facebook Recommendation',
    date: '20 Apr 2023',
  },
  {
    quote:
      'Thank you.....for making our trips so amazing brother.',
    author: 'Bonhideep Roy',
    trip: 'Verified Facebook Recommendation',
    date: '20 Apr 2023',
  },
  {
    quote:
      'Beautiful hospitality, beautiful arrangements, warm behaviour 😍 let’s make a trip with Destination Packers 🌸',
    author: 'Barnali Das',
    trip: 'Verified Facebook Recommendation',
    date: '20 Apr 2022',
  },
];
