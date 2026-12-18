export type RegionKey =
  | 'All Regions'
  | 'Darjeeling'
  | 'Kalimpong'
  | 'Sandakphu'
  | 'Sikkim'
  | 'Meghalaya';

export interface TravelPackage {
  id: string;
  title: string;
  subtitle: string;
  region: Exclude<RegionKey, 'All Regions'>;
  location: string;
  altitude: string;
  duration: string;
  badge: string;
  heroImage: string;
  gallery: string[];
  description: string;
  highlights: string[];
  inclusions: string[];
  bestSeason: string;
  style: 'Homestay' | 'Trek' | 'River & Forest' | 'Heritage & Glamping';
}

export type PlaceKey =
  | 'All Places'
  | 'Bijanbari'
  | 'Darjeeling Retreat'
  | 'Majua'
  | 'Pabong Valley'
  | 'Sittong'
  | 'Sukhiapokhri';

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
    'Sikkim',
    'Meghalaya',
  ],
};

export const TRAVEL_FORMS: TravelFormCategory[] = [
  {
    id: 'homestays',
    tag: 'Slow Stays',
    title: 'Hidden Forest Homestays',
    description: 'Pine-clad hamlets, organic village kitchens, and warm Lepcha & Sherpa hospitality.',
    image: '/images/places/pabong-valley/01.jpeg',
    filterStyle: 'Homestay',
  },
  {
    id: 'treks',
    tag: 'High Altitude',
    title: 'Ridge Treks & Sandakphu',
    description: 'Sleeping Buddha vistas, cloud-kissed ridges, and iconic Land Rover routes.',
    image: '/images/places/sukhiapokhri/06.jpeg',
    filterStyle: 'Trek',
  },
  {
    id: 'river',
    tag: 'Water & Forest',
    title: 'Serene River & Bamboo Trails',
    description: 'Crystal mountain streams, wooden suspension bridges, and forest-edge stone cottages.',
    image: '/images/places/darjeeling-retreat/01.jpeg',
    filterStyle: 'River & Forest',
  },
  {
    id: 'glamping',
    tag: 'Estates & Glamping',
    title: 'Offbeat Glamping & Retreats',
    description: 'Cozy glamping tents, scenic valley balconies, and sunlit mountain suites.',
    image: '/images/places/majua/01.jpeg',
    filterStyle: 'Heritage & Glamping',
  },
];

export const TRAVEL_PACKAGES: TravelPackage[] = [
  {
    id: 'sittong-orchards',
    title: 'Sittong Orange Orchards & Ahaldara',
    subtitle: 'Mandarin groves, Jogighat bamboo bridge & Mahaldhiram tea trails',
    region: 'Darjeeling',
    location: 'Sittong, Kurseong Hills',
    altitude: '4,000 ft',
    duration: '2N / 3D',
    badge: 'Winter Orange Season',
    heroImage: '/images/places/sittong/02.jpeg',
    gallery: [
      '/images/places/sittong/02.jpeg',
      '/images/places/sittong/03.jpeg',
      '/images/places/sittong/01.jpeg',
      '/images/places/sittong/04.jpeg',
    ],
    description:
      'Tucked in the Kurseong foothills, Sittong turns golden with organic mandarin orchards every winter. Stay in cozy A-frame cottages, walk across the Jogighat river bridge, and catch 360-degree sunrises from Ahaldara Viewpoint.',
    highlights: [
      'Ahaldara 360° Kanchenjunga Sunrise Viewpoint',
      'Namthing Pokhri Himalayan Salamander Lake',
      'Jogighat Steel & Bamboo River Bridge',
      'Mahaldhiram Tea Garden & Orange Orchard Walk',
    ],
    inclusions: ['All Homestay Meals', 'Orchard Walk', 'Private Cab Pickup (NJP/IXB)', 'Evening Bonfire'],
    bestSeason: 'Oct – Mar',
    style: 'Homestay',
  },
  {
    id: 'bijanbari-offbeat',
    title: 'Bijanbari Offbeat Darjeeling Valley',
    subtitle: 'Starlit hill balconies, sunrise tea & quiet Himalayan village life',
    region: 'Darjeeling',
    location: 'Bijanbari, Darjeeling Offbeat',
    altitude: '2,500 – 5,000 ft',
    duration: '2N / 3D',
    badge: 'Hidden Valley Escape',
    heroImage: '/images/places/bijanbari/02.jpeg',
    gallery: [
      '/images/places/bijanbari/02.jpeg',
      '/images/places/bijanbari/01.jpeg',
      '/images/places/bijanbari/03.jpeg',
      '/images/places/bijanbari/04.jpeg',
      '/images/places/bijanbari/05.jpeg',
      '/images/places/bijanbari/06.jpeg',
      '/images/places/bijanbari/07.jpeg',
      '/images/places/bijanbari/08.jpeg',
      '/images/places/bijanbari/09.jpeg',
      '/images/places/bijanbari/10.jpeg',
      '/images/places/bijanbari/11.jpeg',
      '/images/places/bijanbari/12.jpeg',
      '/images/places/bijanbari/13.jpeg',
    ],
    description:
      'Tucked away in a lush river valley below Darjeeling, Bijanbari offers peaceful village walks, glowing night-lit hillside views, and golden sunrise mornings with a warm cup of Darjeeling tea.',
    highlights: [
      'Golden Sunrise Tea Over Layered Ridges',
      'Twinkling Night Valley Views from Private Balconies',
      'Rangeet River Valley & Suspension Bridges',
      'Authentic Home-Cooked Mountain Cuisine',
    ],
    inclusions: ['Homestay Accommodation', 'All Daily Meals', 'Private Cab Transfers', 'Local Village Guide'],
    bestSeason: 'Oct – May',
    style: 'Homestay',
  },
  {
    id: 'darjeeling-retreat',
    title: 'Darjeeling Retreat & River Trails',
    subtitle: 'Bamboo river crossings, forest boulders & tranquil hillside stays',
    region: 'Darjeeling',
    location: 'Darjeeling Retreat',
    altitude: '5,500 ft',
    duration: '3N / 4D',
    badge: 'River & Forest',
    heroImage: '/images/places/darjeeling-retreat/01.jpeg',
    gallery: [
      '/images/places/darjeeling-retreat/01.jpeg',
      '/images/places/darjeeling-retreat/02.jpeg',
      '/images/places/darjeeling-retreat/03.jpeg',
      '/images/places/darjeeling-retreat/04.jpeg',
      '/images/places/darjeeling-retreat/05.jpeg',
    ],
    description:
      'Escape crowded town centres for crystal mountain streams, handcrafted bamboo footbridges, and quiet forest-edge retreats in the Darjeeling hills.',
    highlights: [
      'Handcrafted Bamboo Footbridge River Crossings',
      'Guided Forest & Tea-Slope Nature Walks',
      'Peaceful Mountain Retreat Cottages',
      'Fresh Local Meals & Evening Bonfire',
    ],
    inclusions: ['Boutique Retreat Stay', 'Breakfast & Dinner', 'Private Sightseeing Cab', 'Local Trail Escort'],
    bestSeason: 'Year-Round',
    style: 'River & Forest',
  },
  {
    id: 'majua-offbeat',
    title: 'Majua Offbeat Darjeeling & Glamping',
    subtitle: 'Boutique glamping tents, pine ridges & Singalila foothills',
    region: 'Sandakphu',
    location: 'Majua, Offbeat Darjeeling',
    altitude: '7,200 ft',
    duration: '2N / 3D',
    badge: 'Offbeat Glamping',
    heroImage: '/images/places/majua/01.jpeg',
    gallery: [
      '/images/places/majua/01.jpeg',
      '/images/places/majua/02.jpeg',
      '/images/places/majua/03.jpeg',
      '/images/places/majua/04.jpeg',
      '/images/places/majua/05.jpeg',
    ],
    description:
      'Perched near the Singalila foothills en route to Sandakphu, Majua blends untouched Himalayan village serenity with cozy glamping tents and scenic ridge trails.',
    highlights: [
      'Spacious Boutique Glamping Tents',
      'Singalila Foothill Forest & Waterfall Trails',
      'Quiet Village Stays Away from Crowds',
      'Gateway Detour Towards Manebhanjan & Sandakphu',
    ],
    inclusions: ['Glamping / Homestay Stay', 'All Meals Included', 'NJP / IXB Transfers', 'Local Trail Guide'],
    bestSeason: 'Oct – May',
    style: 'Heritage & Glamping',
  },
  {
    id: 'pabong-valley-kalimpong',
    title: 'Pabong Valley — Hidden Gem of Kalimpong',
    subtitle: 'Moonlit hillside cottages, panoramic valley dining & Neora edge',
    region: 'Kalimpong',
    location: 'Pabong Valley, Kalimpong',
    altitude: '4,700 ft',
    duration: '2N / 3D',
    badge: 'Hidden Gem of Kalimpong',
    heroImage: '/images/places/pabong-valley/01.jpeg',
    gallery: [
      '/images/places/pabong-valley/01.jpeg',
      '/images/places/pabong-valley/02.jpeg',
      '/images/places/pabong-valley/03.jpeg',
      '/images/places/pabong-valley/04.jpeg',
    ],
    description:
      'A serene offbeat hamlet in Kalimpong overlooking lush green valleys and distant Himalayan ridges. Enjoy moonlit cottage evenings, glass-walled valley dining, and birding trails along the Neora Valley edge.',
    highlights: [
      'Panoramic Valley-View Dining & Terrace',
      'Moonlit Ridge Cottages & Starlit Skies',
      'Neora Valley Forest & Birdwatching Trails',
      'Char Khol & Loleygaon Scenic Detours',
    ],
    inclusions: ['Hillside Cottage Stay', '4 Daily Meals', 'Dedicated Cab Transfer', 'Local Guide'],
    bestSeason: 'Oct – Jun',
    style: 'Homestay',
  },
  {
    id: 'sukhiapokhri-sandakphu',
    title: 'Sukhiapokhri & Sandakphu Ridge Gateway',
    subtitle: 'Cloud-sea balconies, heritage mountain suites & Singalila route',
    region: 'Sandakphu',
    location: 'Sukhiapokhri & Sandakphu Route',
    altitude: '7,200 – 11,930 ft',
    duration: '4N / 5D',
    badge: 'Most Iconic Route',
    heroImage: '/images/places/sukhiapokhri/06.jpeg',
    gallery: [
      '/images/places/sukhiapokhri/06.jpeg',
      '/images/places/sukhiapokhri/01.jpeg',
      '/images/places/sukhiapokhri/02.jpeg',
      '/images/places/sukhiapokhri/03.jpeg',
      '/images/places/sukhiapokhri/04.jpeg',
      '/images/places/sukhiapokhri/05.jpeg',
      '/images/places/sukhiapokhri/07.jpeg',
      '/images/places/sukhiapokhri/08.jpeg',
      '/images/places/sukhiapokhri/09.jpeg',
      '/images/places/sukhiapokhri/10.jpeg',
    ],
    description:
      'Base yourself in misty Sukhiapokhri—the gateway to Jorpokhri, Mirik, and the iconic Sandakphu-Phalut Singalila ridge. Wake up above a sea of clouds in warm timber-finished mountain suites before heading up the Sleeping Buddha trail.',
    highlights: [
      'Above-the-Clouds Balcony Views at Dawn',
      'Jorpokhri Twin Lakes & Pine Ridge Walks',
      'Manebhanjan & Sandakphu Land Rover / Trek Access',
      'Warm Heritage-Style Mountain Suites',
    ],
    inclusions: ['Mountain Suite & Homestay', 'Breakfast & Dinner', 'Private SUV / Land Rover Support', 'Permit Assistance'],
    bestSeason: 'Mar – May & Oct – Dec',
    style: 'Trek',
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
    'Sittong',
    'Sittong, Darjeeling Hills',
    'sittong',
    4,
    'Homestays',
    'Cozy A-frame cottages, mandarin orchards, and quiet hill stays in Sittong.'
  ),
  ...buildPlacePhotos(
    'Bijanbari',
    'Bijanbari, Darjeeling Offbeat',
    'bijanbari',
    13,
    'Mountains',
    'Golden sunrise tea, starlit hill balconies, and offbeat valley life in Bijanbari.'
  ),
  ...buildPlacePhotos(
    'Darjeeling Retreat',
    'Darjeeling Retreat',
    'darjeeling-retreat',
    5,
    'Forest & River',
    'Bamboo river crossings, forest boulders, and tranquil hillside stays at Darjeeling Retreat.'
  ),
  ...buildPlacePhotos(
    'Majua',
    'Majua, Offbeat Darjeeling',
    'majua',
    5,
    'Homestays',
    'Boutique glamping tents and secluded ridge trails in Majua near the Singalila foothills.'
  ),
  ...buildPlacePhotos(
    'Pabong Valley',
    'Pabong Valley, Kalimpong',
    'pabong-valley',
    4,
    'Mountains',
    'Moonlit hillside cottages and panoramic valley-view dining in Pabong Valley, Kalimpong.'
  ),
  ...buildPlacePhotos(
    'Sukhiapokhri',
    'Sukhiapokhri, Sandakphu Route',
    'sukhiapokhri',
    10,
    'Mountains',
    'Above-the-clouds balconies and warm timber mountain suites in Sukhiapokhri.'
  ),
];

export const TRANSIT_ROUTES = [
  { from: 'IXB (Bagdogra)', to: 'Sittong & Bijanbari', via: 'Via Rohini & Kurseong Ridge', time: '~2.5 Hours' },
  { from: 'NJP Railway Station', to: 'Darjeeling Retreat & Majua', via: 'Via Sonada & Jorebungalow', time: '~3.0 Hours' },
  { from: 'Siliguri Basecamp', to: 'Pabong Valley (Kalimpong)', via: 'Via Kalimpong & Char Khol', time: '~3.5 Hours' },
  { from: 'Siliguri Basecamp', to: 'Sukhiapokhri & Sandakphu', via: 'Via Mirik & Manebhanjan', time: '~3.5 Hours' },
];

export const TESTIMONIALS = [
  {
    quote:
      'The dawn over Sandakphu changed how I look at mountains. Sujoy’s team in Siliguri organized our Singalila permits and Land Rover ride seamlessly.',
    author: 'Sourav Sengupta',
    trip: 'Kolkata · Sandakphu Ridge Trail',
    date: 'Oct 2025',
  },
  {
    quote:
      'No overcrowded Mall Road noise. Sittong and Bijanbari felt like stepping into a quiet mountain fairytale with fresh orange juice and wood-fire hospitality.',
    author: 'Ananya Mukherjee',
    trip: 'Bengaluru · Sittong & Bijanbari',
    date: 'Nov 2025',
  },
  {
    quote:
      'Transparent local pricing with direct Bolero cab coordination right from NJP station. Every homestay they picked in Pabong Valley was spotless and full of warmth.',
    author: 'Debashis Roy',
    trip: 'Guwahati · Kalimpong Pabong Circuit',
    date: 'Dec 2025',
  },
];
