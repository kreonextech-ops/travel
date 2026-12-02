export type RegionKey =
  | 'All Regions'
  | 'North Bengal'
  | 'Darjeeling'
  | 'Kalimpong'
  | 'Sikkim'
  | 'Sandakphu'
  | 'Meghalaya';

export interface TravelPackage {
  id: string;
  title: string;
  subtitle: string;
  region: Exclude<RegionKey, 'All Regions'>;
  location: string;
  altitude: string;
  duration: string;
  price: string;
  priceUnit: string;
  rating: string;
  reviews: number;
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
  category: 'All' | 'Mountain Views' | 'Homestays & Rooms' | 'Forest & River' | 'Glamping & Estates';
  caption: string;
}

export interface TravelFormCategory {
  id: string;
  tag: string;
  title: string;
  description: string;
  countText: string;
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
  basecamps: [
    {
      name: 'Siliguri Ground Basecamp',
      tag: 'Primary Coordination Hub',
      address: 'Shivmandir, Siliguri (Dist. Darjeeling), West Bengal',
      details: '24/7 dispatch desk, Bagdogra (IXB) & NJP pickup coordination, Sandakphu 4x4 fleet.',
    },
    {
      name: 'Chopra Operations Wing',
      tag: 'Field Logistics & Supply',
      address: 'Chopra (Dist. Uttar Dinajpur), West Bengal',
      details: 'Route planning, regional transfers, and verified local village homestay network.',
    },
  ],
  regionsCovered: [
    'North Bengal',
    'Darjeeling',
    'Sikkim',
    'Kalimpong',
    'Sandakphu',
    'Meghalaya',
  ],
};

export const TRAVEL_FORMS: TravelFormCategory[] = [
  {
    id: 'homestays',
    tag: 'Slow Stays',
    title: 'Hidden Forest Homestays',
    description: 'Pine-clad hamlets, organic village kitchens, and warm Lepcha & Sherpa hospitality.',
    countText: '40+ Verified Stays',
    image: '/images/places/place-18.jpg',
    filterStyle: 'Homestay',
  },
  {
    id: 'treks',
    tag: 'High Altitude',
    title: 'Ridge Treks & Sandakphu',
    description: 'Sleeping Buddha vistas, rhododendron trails, and iconic Land Rover ridge rides.',
    countText: '12 Ridge Routes',
    image: '/images/places/place-11.jpg',
    filterStyle: 'Trek',
  },
  {
    id: 'river',
    tag: 'Water & Forest',
    title: 'Serene River & Bamboo Trails',
    description: 'Crystal mountain streams, wooden suspension bridges, and forest-edge stone cottages.',
    countText: '18 Offbeat Valleys',
    image: '/images/places/place-27.jpg',
    filterStyle: 'River & Forest',
  },
  {
    id: 'glamping',
    tag: 'Estates & Cabins',
    title: 'Tea Estates & Glamping Retreats',
    description: 'Panoramic glass suites, luxury hillside tents, and infinity-edge mountain views.',
    countText: 'Direct Local Tariffs',
    image: '/images/places/place-23.jpg',
    filterStyle: 'Heritage & Glamping',
  },
];

export const TRAVEL_PACKAGES: TravelPackage[] = [
  {
    id: 'sittong-orchards',
    title: 'Sittong Orange Orchards & Ahaldara',
    subtitle: 'Mandarin groves, Jogighat bamboo bridge & Mahaldhiram tea trails',
    region: 'North Bengal',
    location: 'Sittong, Kurseong Hills',
    altitude: '4,000 ft',
    duration: '2N / 3D',
    price: '₹3,999',
    priceUnit: 'per person',
    rating: '4.9',
    reviews: 148,
    badge: 'Winter Orange Season',
    heroImage: '/images/places/place-10.jpg',
    gallery: [
      '/images/places/place-10.jpg',
      '/images/places/place-04.jpg',
      '/images/places/place-03.jpg',
      '/images/places/place-01.jpg',
      '/images/places/place-02.jpg',
    ],
    description:
      'Tucked in the Kurseong foothills, Sittong turns golden with organic mandarin orchards every winter. Wake up to misty valley tea, walk across the Jogighat river bridge, and catch 360-degree sunrises from Ahaldara Viewpoint.',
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
    id: 'chatakpur-cloud-village',
    title: 'Chatakpur & Ahaldara Cloud Village',
    subtitle: 'Car-free eco hamlet perched inside Senchal Wildlife Sanctuary',
    region: 'Darjeeling',
    location: 'Chatakpur, Darjeeling',
    altitude: '7,887 ft',
    duration: '2N / 3D',
    price: '₹4,999',
    priceUnit: 'per person',
    rating: '4.9',
    reviews: 94,
    badge: 'Above The Clouds',
    heroImage: '/images/places/place-37.jpg',
    gallery: [
      '/images/places/place-37.jpg',
      '/images/places/place-40.jpg',
      '/images/places/place-12.jpg',
      '/images/places/place-39.jpg',
    ],
    description:
      'Float literally above a sea of clouds in Chatakpur. Surrounded by dense Senchal pine forests and Himalayan birdlife, this quiet village offers uninterrupted views of Mt. Kanchenjunga right from your wooden cottage balcony.',
    highlights: [
      'Wooden Watchtower Sunrise over Kanchenjunga',
      'Guided Senchal Forest & Pokhri Trail',
      'Organic Home-Cooked Mountain Cuisine',
      'Zero Commercial Traffic & Pure Silence',
    ],
    inclusions: ['Sanctuary Entry Permit', 'Full Board Meals', 'Dedicated 4x4 Transfer', 'Local Guide'],
    bestSeason: 'Oct – May',
    style: 'Homestay',
  },
  {
    id: 'sandakphu-phalut',
    title: 'Sandakphu & Phalut Sleeping Buddha',
    subtitle: 'Singalila Ridge Land Rover expedition & alpine trekking',
    region: 'Sandakphu',
    location: 'Singalila National Park',
    altitude: '11,930 ft',
    duration: '5N / 6D',
    price: '₹9,800',
    priceUnit: 'per person',
    rating: '5.0',
    reviews: 213,
    badge: 'Most Iconic Route',
    heroImage: '/images/places/place-11.jpg',
    gallery: [
      '/images/places/place-11.jpg',
      '/images/places/place-41.jpg',
      '/images/places/place-38.jpg',
      '/images/places/place-13.jpg',
    ],
    description:
      'Stand along the Indo-Nepal ridge facing four of the world’s five highest peaks—Everest, Kanchenjunga, Lhotse, and Makalu. Choose between a classic multi-day ridge trek or a vintage 4x4 Land Rover expedition.',
    highlights: [
      '180° Sleeping Buddha Panorama at Dawn',
      'Tumling, Kalipokhri & Bikheybhanjang Ridge',
      'Red Panda Habitat in Singalila Forest',
      'Cozy Tea-House & Mountain Lodge Stays',
    ],
    inclusions: ['Singalila Permits', '4x4 Land Rover / Trek Support', 'All Meals & Hot Water', 'Experienced Local Guide'],
    bestSeason: 'Mar – May & Oct – Dec',
    style: 'Trek',
  },
  {
    id: 'takdah-tinchuley',
    title: 'Takdah, Tinchuley & Lamahatta',
    subtitle: 'Heritage tea estates, pine ridges & panoramic glass cottages',
    region: 'Darjeeling',
    location: 'Takdah & Tinchuley',
    altitude: '5,500 ft',
    duration: '3N / 4D',
    price: '₹5,499',
    priceUnit: 'per person',
    rating: '4.8',
    reviews: 126,
    badge: 'Tea & Pine Escape',
    heroImage: '/images/places/place-18.jpg',
    gallery: [
      '/images/places/place-18.jpg',
      '/images/places/place-16.jpg',
      '/images/places/place-17.jpg',
      '/images/places/place-19.jpg',
      '/images/places/place-21.jpg',
    ],
    description:
      'Skip crowded Mall Road and unwind in sunlit glass-walled mountain rooms overlooking Rungli Rungliot tea gardens. Enjoy prayer-flag terraces, Gumbadara sunrise hikes, and quiet pine trails in Lamahatta.',
    highlights: [
      'Rungli Rungliot Tea Estate & Orchid Centre',
      'Lamahatta Sacred Pine Park & Lake',
      'Tinchuley Sunrise Point & Monastery',
      'Peshok Tea Garden Viewpoint Drive',
    ],
    inclusions: ['Boutique Mountain Stay', 'Breakfast & Dinner', 'Private Sightseeing Cab', 'Tea Tasting Session'],
    bestSeason: 'Year-Round',
    style: 'Heritage & Glamping',
  },
  {
    id: 'rishikhola-kolakham',
    title: 'Rishikhola, Lava & Kolakham Trail',
    subtitle: 'Riverside stone cabins, bamboo bridges & Neora Valley waterfalls',
    region: 'Kalimpong',
    location: 'Kalimpong & Neora Valley',
    altitude: '6,200 ft',
    duration: '3N / 4D',
    price: '₹6,200',
    priceUnit: 'per person',
    rating: '4.8',
    reviews: 109,
    badge: 'River & Forest',
    heroImage: '/images/places/place-27.jpg',
    gallery: [
      '/images/places/place-27.jpg',
      '/images/places/place-29.jpg',
      '/images/places/place-28.jpg',
      '/images/places/place-30.jpg',
      '/images/places/place-31.jpg',
    ],
    description:
      'Fall asleep to the sound of the Reshi river flowing past your stone cottage. Cross rustic bamboo bridges, hike through mossy Neora Valley forests to Changey Waterfall, and enjoy acoustic guitar nights by the hearth.',
    highlights: [
      'Reshi Riverbank Stone Cottages & Campfire',
      'Changey Waterfall & Neora Valley Edge',
      'Lava Monastery & Pine Ridge Sunset',
      'Sillery Gaon & Ramitey Viewpoint Detour',
    ],
    inclusions: ['Riverside & Forest Stays', 'All Meals Included', 'Dedicated Bolero/Sumo', 'Forest Entry Assistance'],
    bestSeason: 'Oct – Jun',
    style: 'River & Forest',
  },
  {
    id: 'sillery-gaon-kalimpong',
    title: 'Sillery Gaon & Chuikhim Hamlets',
    subtitle: 'Fairy-lit hillside balconies, starlit valleys & wood-fire kitchens',
    region: 'Kalimpong',
    location: 'Upper Kalimpong Ridges',
    altitude: '6,000 ft',
    duration: '2N / 3D',
    price: '₹4,250',
    priceUnit: 'per person',
    rating: '4.9',
    reviews: 87,
    badge: 'Starlit Ridges',
    heroImage: '/images/places/place-20.jpg',
    gallery: [
      '/images/places/place-20.jpg',
      '/images/places/place-14.jpg',
      '/images/places/place-15.jpg',
      '/images/places/place-13.jpg',
    ],
    description:
      'Known as "New Darjeeling" without the crowds, Sillery Gaon and Chuikhim offer cinematic night views of twinkling valley lights, warm wood-paneled rooms, and quiet walks to Damsang Fort.',
    highlights: [
      'Ramitey Viewpoint (Teesta River 14 Bends)',
      'Damsang Fort Historical Forest Trek',
      'Fairy-Lit Terrace & Starry Valley Nights',
      'Authentic Nepali & Lepcha Home Meals',
    ],
    inclusions: ['Wooden Homestay Room', '4 Daily Meals', 'NJP / Siliguri Transfers', 'Local Trail Escort'],
    bestSeason: 'Sep – May',
    style: 'Homestay',
  },
  {
    id: 'sikkim-yuksom-barong',
    title: 'West & South Sikkim: Yuksom & Barong',
    subtitle: 'Heritage mountain suites, sacred alpine lakes & hot springs',
    region: 'Sikkim',
    location: 'Yuksom, Pelling & Barong',
    altitude: '5,840 – 13,000 ft',
    duration: '4N / 5D',
    price: '₹8,500',
    priceUnit: 'per person',
    rating: '4.9',
    reviews: 134,
    badge: 'Heritage & Monasteries',
    heroImage: '/images/places/place-34.jpg',
    gallery: [
      '/images/places/place-34.jpg',
      '/images/places/place-35.jpg',
      '/images/places/place-36.jpg',
      '/images/places/place-32.jpg',
      '/images/places/place-09.jpg',
    ],
    description:
      'Journey through Sikkim’s historic first capital in Yuksom, sacred Khecheopalri Lake, and the tranquil ridges of Barong. Stay in warm heritage-style mountain rooms with sweeping Himalayan window views.',
    highlights: [
      'Khecheopalri Wishing Lake & Dubdi Monastery',
      'Kanchenjunga Falls & Rimbi Orange Garden',
      'Barong Village & Rangit Hot Springs',
      'Optional Dzongri High-Altitude Day Extensions',
    ],
    inclusions: ['Heritage Hotel & Homestay', 'Breakfast & Dinner', 'Private SUV Throughout', 'Sikkim Permit Support'],
    bestSeason: 'Mar – Jun & Oct – Dec',
    style: 'Heritage & Glamping',
  },
  {
    id: 'meghalaya-offbeat',
    title: 'Meghalaya Living Roots & Eco Glamping',
    subtitle: 'Shnongpdeng crystal rivers, Nongriat double-decker bridge & hill retreats',
    region: 'Meghalaya',
    location: 'Cherrapunji, Nongriat & Dawki',
    altitude: '4,869 ft',
    duration: '4N / 5D',
    price: '₹12,900',
    priceUnit: 'per person',
    rating: '4.9',
    reviews: 162,
    badge: 'Northeast Special',
    heroImage: '/images/places/place-23.jpg',
    gallery: [
      '/images/places/place-23.jpg',
      '/images/places/place-22.jpg',
      '/images/places/place-25.jpg',
      '/images/places/place-24.jpg',
      '/images/places/place-26.jpg',
    ],
    description:
      'Explore the abode of clouds from cliffside eco-glamping tents and infinity-pool mountain retreats. Trek down to Nongriat’s living root bridges and kayak on the glass-clear Umngot river at Shnongpdeng.',
    highlights: [
      'Nongriat Double-Decker Living Root Bridge',
      'Shnongpdeng Crystal River Camping & Boating',
      'Wei Sawdong & Nohkalikai Waterfalls',
      'Boutique Glamping Tents & Hilltop Pools',
    ],
    inclusions: ['Glamping & Boutique Stays', 'Guwahati Airport Pickup/Drop', 'Breakfast & Camp Meals', 'Local Trail Guide'],
    bestSeason: 'Oct – Apr',
    style: 'Heritage & Glamping',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'g-01',
    src: '/images/places/place-11.jpg',
    title: 'Mt. Kanchenjunga Dawn',
    place: 'Sandakphu & Darjeeling Ridge',
    category: 'Mountain Views',
    caption: 'Crystal-clear morning panorama of the Kanchenjunga massif above forested ridges.',
  },
  {
    id: 'g-02',
    src: '/images/places/place-02.jpg',
    title: 'Sittong A-Frame Cottages',
    place: 'Sittong, North Bengal',
    category: 'Homestays & Rooms',
    caption: 'Warm glowing cabins nestled beside Ahaldara, Jogighat, and Namthing Pokhri.',
  },
  {
    id: 'g-03',
    src: '/images/places/place-10.jpg',
    title: 'Golden Sunrise Tea',
    place: 'Kurseong & Sittong Hills',
    category: 'Mountain Views',
    caption: 'First-flush Darjeeling tea served on the balcony as the sun rises over the valley.',
  },
  {
    id: 'g-04',
    src: '/images/places/place-37.jpg',
    title: 'Above the Sea of Clouds',
    place: 'Chatakpur Eco Village',
    category: 'Mountain Views',
    caption: 'A misty morning sea of clouds drifting right beneath your hillside cottage balcony.',
  },
  {
    id: 'g-05',
    src: '/images/places/place-27.jpg',
    title: 'Reshi River Bamboo Bridge',
    place: 'Rishikhola, Kalimpong',
    category: 'Forest & River',
    caption: 'Handcrafted bamboo footbridge spanning crystal-clear Himalayan river boulders.',
  },
  {
    id: 'g-06',
    src: '/images/places/place-18.jpg',
    title: 'Panoramic Glass Bedroom',
    place: 'Takdah & Tinchuley',
    category: 'Homestays & Rooms',
    caption: 'Wake up wrapped in warm blankets with 270-degree mountain views from bed.',
  },
  {
    id: 'g-07',
    src: '/images/places/place-23.jpg',
    title: 'Hilltop Infinity Pool',
    place: 'Meghalaya & Eastern Hills',
    category: 'Glamping & Estates',
    caption: 'Unwind by the mountain-facing infinity pool with panoramic cloud-kissed ridges.',
  },
  {
    id: 'g-08',
    src: '/images/places/place-16.jpg',
    title: 'Prayer Flags & First Light',
    place: 'Lamahatta & Tinchuley',
    category: 'Mountain Views',
    caption: 'Vibrant Tibetan prayer flags framing a golden Himalayan sunrise.',
  },
  {
    id: 'g-09',
    src: '/images/places/place-29.jpg',
    title: 'Forest Stone Cottage',
    place: 'Rishikhola & Kolakham',
    category: 'Forest & River',
    caption: 'Ivy-draped stone walls tucked deep inside tranquil mountain woodland.',
  },
  {
    id: 'g-10',
    src: '/images/places/place-22.jpg',
    title: 'Boutique Glamping Tent',
    place: 'Offbeat Eco Camp',
    category: 'Glamping & Estates',
    caption: 'Spacious canvas glamping suite with plush bedding and warm ambient lighting.',
  },
  {
    id: 'g-11',
    src: '/images/places/place-20.jpg',
    title: 'Fairy-Lit Night Terrace',
    place: 'Sillery Gaon, Kalimpong',
    category: 'Homestays & Rooms',
    caption: 'Cozy wooden chairs, warm string lights, and twinkling valley lights after dusk.',
  },
  {
    id: 'g-12',
    src: '/images/places/place-30.jpg',
    title: 'Stone Hearth & Guitar Lounge',
    place: 'Kolakham Forest Stay',
    category: 'Homestays & Rooms',
    caption: 'Gather around with acoustic music and warm mountain tea after a forest hike.',
  },
  {
    id: 'g-13',
    src: '/images/places/place-28.jpg',
    title: 'Elevated Forest Treehouse',
    place: 'Neora Valley Edge',
    category: 'Forest & River',
    caption: 'Wooden stilt cabin surrounded by moss-covered trees and morning birdsong.',
  },
  {
    id: 'g-14',
    src: '/images/places/place-12.jpg',
    title: 'Twilight Ridge Overlook',
    place: 'Ahaldara & Darjeeling',
    category: 'Mountain Views',
    caption: 'Watching golden sunset clouds drift across layered Himalayan foothills.',
  },
  {
    id: 'g-15',
    src: '/images/places/place-34.jpg',
    title: 'Heritage Mountain Suite',
    place: 'Yuksom & West Sikkim',
    category: 'Homestays & Rooms',
    caption: 'Classic timber-floored suite with orange accents and wide valley windows.',
  },
  {
    id: 'g-16',
    src: '/images/places/place-17.jpg',
    title: 'Blue Sky Prayer Terrace',
    place: 'Takdah Ridge',
    category: 'Glamping & Estates',
    caption: 'Al-fresco breakfast under fluttering prayer flags and crisp mountain skies.',
  },
  {
    id: 'g-17',
    src: '/images/places/place-40.jpg',
    title: 'Hillside Alpine Cottage',
    place: 'Chatakpur Ridge',
    category: 'Forest & River',
    caption: 'Stone-and-timber mountain home with terraced flower gardens.',
  },
  {
    id: 'g-18',
    src: '/images/places/place-15.jpg',
    title: 'Warm Pinewood Bedroom',
    place: 'Sillery Gaon',
    category: 'Homestays & Rooms',
    caption: 'Sunlit pinewood interiors crafted by local village carpenters.',
  },
];

export const TRANSIT_ROUTES = [
  { from: 'IXB (Bagdogra)', to: 'Sittong & Takdah', via: 'Via Rohini & Peshok Ridge', time: '~2.5 Hours' },
  { from: 'NJP Railway Station', to: 'Chatakpur & Tinchuley', via: 'Via Sonada & Jorebungalow', time: '~3.0 Hours' },
  { from: 'Siliguri Basecamp', to: 'Rishikhola & Kolakham', via: 'Via Kalimpong & Pedong', time: '~3.5 Hours' },
  { from: 'Siliguri Basecamp', to: 'Sandakphu (Manebhanjan)', via: 'Via Mirik & Sukhiapokhri', time: '~3.5 Hours' },
];

export const TESTIMONIALS = [
  {
    quote:
      'The dawn over Sandakphu changed how I look at mountains. Sujoy’s team in Siliguri organized our Singalila permits and 4x4 Land Rover seamlessly.',
    author: 'Sourav Sengupta',
    trip: 'Kolkata · Sandakphu Ridge Trail',
    date: 'Oct 2025',
  },
  {
    quote:
      'No overcrowded Mall Road noise. Sittong and Chatakpur felt like stepping into a quiet mountain fairytale with fresh orange juice and wood-fire hospitality.',
    author: 'Ananya Mukherjee',
    trip: 'Bengaluru · Sittong & Chatakpur',
    date: 'Nov 2025',
  },
  {
    quote:
      'Transparent local pricing with direct Bolero cab coordination right from NJP station. Every homestay they picked was spotless and full of warmth.',
    author: 'Debashis Roy',
    trip: 'Guwahati · Kalimpong Forest Circuit',
    date: 'Dec 2025',
  },
];
