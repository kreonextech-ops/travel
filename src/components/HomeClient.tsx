'use client';

import { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  Camera,
  CheckCircle2,
  Clock,
  Compass,
  Expand,
  HeartHandshake,
  Home,
  Mail,
  MapPin,
  MessageCircle,
  Mountain,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from 'lucide-react';
import {
  COMPANY_INFO,
  GALLERY_PHOTOS,
  GalleryPhoto,
  RegionKey,
  TESTIMONIALS,
  TRANSIT_ROUTES,
  TRAVEL_FORMS,
  TRAVEL_PACKAGES,
  TravelPackage,
} from '../data/travelData';
import { Navbar } from './Navbar';
import { Hero } from './Hero';
import { PackageModal } from './PackageModal';
import { LightboxModal } from './LightboxModal';

const REGION_TABS: RegionKey[] = [
  'All Regions',
  'North Bengal',
  'Darjeeling',
  'Kalimpong',
  'Sikkim',
  'Sandakphu',
  'Meghalaya',
];

const GALLERY_TABS: GalleryPhoto['category'][] = [
  'All',
  'Mountain Views',
  'Homestays & Rooms',
  'Forest & River',
  'Glamping & Estates',
];

export function App() {
  const [selectedRegion, setSelectedRegion] = useState<RegionKey>('All Regions');
  const [selectedStyle, setSelectedStyle] = useState<TravelPackage['style'] | 'All'>('All');
  const [activePackage, setActivePackage] = useState<TravelPackage | null>(null);

  const [galleryCategory, setGalleryCategory] = useState<GalleryPhoto['category']>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Custom Inquiry Form State
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formRegion, setFormRegion] = useState('North Bengal & Darjeeling');
  const [formMonth, setFormMonth] = useState('October – December');
  const [formNotes, setFormNotes] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  const destinationsRef = useRef<HTMLElement>(null);
  const inquiryRef = useRef<HTMLElement>(null);

  const filteredPackages = useMemo(() => {
    return TRAVEL_PACKAGES.filter((pkg) => {
      const matchRegion = selectedRegion === 'All Regions' || pkg.region === selectedRegion;
      const matchStyle = selectedStyle === 'All' || pkg.style === selectedStyle;
      return matchRegion && matchStyle;
    });
  }, [selectedRegion, selectedStyle]);

  const filteredGallery = useMemo(() => {
    if (galleryCategory === 'All') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((p) => p.category === galleryCategory);
  }, [galleryCategory]);

  const handleHeroSearch = (region: RegionKey, style: TravelPackage['style'] | 'All') => {
    setSelectedRegion(region);
    setSelectedStyle(style);
    destinationsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCategorySelect = (style: TravelPackage['style'] | 'All') => {
    setSelectedRegion('All Regions');
    setSelectedStyle(style);
    destinationsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToInquiry = () => {
    inquiryRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const whatsappInquiryUrl = useMemo(() => {
    const msg = `Hi Destination Packers! My name is ${formName || 'a traveler'} (${
      formPhone || 'callback requested'
    }). I'd like to plan a trip to ${formRegion} around ${formMonth}. ${
      formNotes ? `Notes: ${formNotes}` : ''
    }`;
    return `https://wa.me/${COMPANY_INFO.phoneRaw}?text=${encodeURIComponent(msg)}`;
  }, [formName, formPhone, formRegion, formMonth, formNotes]);

  return (
    <div className="min-h-screen bg-[#FFFBF4] text-[#14231C]">
      <Navbar onPlanTripClick={scrollToInquiry} />
      <Hero onSearch={handleHeroSearch} />

      {/* 1. TRAVEL FORMS BUILT FOR WONDER */}
      <section id="experiences" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
              Curated Explorations
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#14231C] sm:text-5xl">
              Travel Forms Built For Wonder
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#3F5347]">
            Choose the rhythm that suits your soul — from lazy mandarin-orchard mornings to
            high-altitude Singalila ridge traverses.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TRAVEL_FORMS.map((form) => (
            <button
              key={form.id}
              onClick={() => handleCategorySelect(form.filterStyle)}
              className="pop-card group relative flex h-80 cursor-pointer flex-col justify-end overflow-hidden rounded-3xl border border-amber-200/70 bg-[#14231C] p-6 text-left shadow-md"
            >
              <img
                src={form.image}
                alt={form.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1A13] via-[#0D1A13]/45 to-transparent" />

              <span className="relative z-10 inline-block w-fit rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                {form.tag}
              </span>
              <h3 className="relative z-10 mt-3 font-serif text-2xl font-bold text-white">
                {form.title}
              </h3>
              <p className="relative z-10 mt-1.5 text-xs leading-relaxed text-stone-200/90">
                {form.description}
              </p>
              <div className="relative z-10 mt-4 flex items-center gap-1.5 text-xs font-bold text-amber-300">
                {form.countText}
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 2. FEATURED OFFBEAT ESCAPES (WITH POP-UP DETAIL MODAL) */}
      <section
        id="destinations"
        ref={destinationsRef}
        className="border-y border-amber-200/60 bg-gradient-to-b from-[#FEF6E6] to-[#FFFBF4] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
                Handcrafted Itineraries
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#14231C] sm:text-5xl">
                Featured Offbeat Escapes
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[#3F5347]">
                Click any destination card to pop open full photo galleries, route highlights, and
                transparent direct tariffs.
              </p>
            </div>

            {/* Region Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {REGION_TABS.map((region) => {
                const active = selectedRegion === region;
                return (
                  <button
                    key={region}
                    onClick={() => setSelectedRegion(region)}
                    className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition-all ${
                      active
                        ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-md shadow-orange-500/25'
                        : 'border border-amber-300/80 bg-white text-[#14231C] hover:border-orange-400 hover:bg-amber-50'
                    }`}
                  >
                    {region}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Style Filter Chip */}
          {selectedStyle !== 'All' && (
            <div className="mt-5 flex items-center gap-3">
              <span className="text-xs font-medium text-[#3F5347]">
                Filtered by style:{' '}
                <strong className="text-orange-700">{selectedStyle}</strong>
              </span>
              <button
                onClick={() => setSelectedStyle('All')}
                className="cursor-pointer rounded-full border border-orange-300 bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700 hover:bg-orange-100"
              >
                Clear style filter
              </button>
            </div>
          )}

          {/* Cards Grid */}
          {filteredPackages.length === 0 ? (
            <div className="mt-10 rounded-3xl border border-amber-200 bg-white p-10 text-center">
              <p className="font-serif text-2xl font-semibold text-[#14231C]">
                No exact match for that filter combination
              </p>
              <p className="mt-2 text-sm text-[#3F5347]">
                We can custom-craft any route across North Bengal, Sikkim, or Meghalaya!
              </p>
              <button
                onClick={() => {
                  setSelectedRegion('All Regions');
                  setSelectedStyle('All');
                }}
                className="mt-4 cursor-pointer rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-6 py-2.5 text-xs font-bold text-white"
              >
                Show All Escapes
              </button>
            </div>
          ) : (
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredPackages.map((pkg) => (
                <article
                  key={pkg.id}
                  onClick={() => setActivePackage(pkg)}
                  className="pop-card group flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-amber-200/80 bg-white shadow-sm"
                >
                  {/* Image */}
                  <div className="relative h-60 overflow-hidden bg-stone-200">
                    <img
                      src={pkg.heroImage}
                      alt={pkg.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />

                    {/* Top Badges */}
                    <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#102019]/85 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-300 backdrop-blur-sm">
                        {pkg.region}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-[#14231C] shadow">
                        <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                        {pkg.rating}
                      </span>
                    </div>

                    {/* Bottom Meta on Image */}
                    <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-xs font-semibold text-white">
                      <span className="inline-flex items-center gap-1.5">
                        <Mountain className="h-3.5 w-3.5 text-amber-300" />
                        {pkg.altitude}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-600/90 px-2.5 py-0.5 text-[11px]">
                        <Clock className="h-3 w-3" />
                        {pkg.duration}
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-orange-600">
                        {pkg.badge}
                      </span>
                      <span className="text-[11px] font-medium text-[#556B5E]">
                        {pkg.bestSeason}
                      </span>
                    </div>

                    <h3 className="mt-1.5 font-serif text-2xl font-bold leading-snug text-[#14231C] group-hover:text-orange-600 transition-colors">
                      {pkg.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#3F5347]">
                      {pkg.subtitle}. {pkg.description}
                    </p>

                    {/* Inclusion Pills */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {pkg.inclusions.slice(0, 3).map((inc) => (
                        <span
                          key={inc}
                          className="rounded-md bg-amber-50 px-2 py-1 text-[11px] font-medium text-amber-900 border border-amber-200/70"
                        >
                          {inc}
                        </span>
                      ))}
                    </div>

                    {/* Footer */}
                    <div className="mt-auto flex items-center justify-between border-t border-amber-100 pt-4 mt-5">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-[#556B5E]">
                          All-Inclusive Direct
                        </p>
                        <p className="text-lg font-extrabold text-[#14231C]">
                          {pkg.price}{' '}
                          <span className="text-xs font-normal text-[#556B5E]">
                            / {pkg.priceUnit}
                          </span>
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition group-hover:shadow-md">
                        View &amp; Pop Up
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 3. PLACES & PHOTOS INTERACTIVE POP-UP GALLERY */}
      <section id="gallery" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
              <Camera className="h-3.5 w-3.5" />
              Real Moments &amp; Verified Properties
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#14231C] sm:text-5xl">
              Places &amp; Stays Gallery
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#3F5347]">
              Click any photo to pop it open in full screen and explore our real homestays,
              bamboo bridges, mountain suites, and Kanchenjunga sunrises.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {GALLERY_TABS.map((cat) => (
              <button
                key={cat}
                onClick={() => setGalleryCategory(cat)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition ${
                  galleryCategory === cat
                    ? 'bg-[#14231C] text-amber-300 shadow'
                    : 'border border-amber-200 bg-white text-[#14231C] hover:bg-amber-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {filteredGallery.map((photo, idx) => (
            <button
              key={photo.id}
              onClick={() => setLightboxIndex(idx)}
              className="pop-card group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-2xl border border-amber-200/70 bg-stone-200 text-left"
            >
              <img
                src={photo.src}
                alt={photo.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-80 transition-opacity group-hover:opacity-95" />
              <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/45 text-amber-300 opacity-0 backdrop-blur-sm transition-all group-hover:opacity-100">
                <Expand className="h-4 w-4" />
              </div>
              <div className="absolute bottom-3 left-3 right-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                  {photo.place}
                </p>
                <p className="font-serif text-base font-bold text-white sm:text-lg">
                  {photo.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 4. GROUND BASECAMPS & PRIVATE 4x4 FLEET */}
      <section
        id="basecamps"
        className="bg-[#102019] py-16 text-white sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <span className="inline-block rounded-full border border-amber-400/40 bg-amber-500/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                Physical Operations · Siliguri &amp; Chopra
              </span>
              <h2 className="mt-4 font-serif text-3xl font-semibold text-white sm:text-5xl">
                We Live At The Gateways of North Bengal.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-stone-300 sm:text-base">
                Unlike distant metro call-center aggregators, our team operates directly from
                Shivmandir (Siliguri) and Chopra (Uttar Dinajpur). We inspect every homestay
                in person, coordinate Bagdogra/NJP pickups, and run our own 4x4 ridge fleet.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {COMPANY_INFO.basecamps.map((camp) => (
                  <div
                    key={camp.name}
                    className="rounded-2xl border border-amber-400/25 bg-white/5 p-5 backdrop-blur-sm"
                  >
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                      {camp.tag}
                    </span>
                    <h3 className="mt-1 font-serif text-xl font-bold text-white">
                      {camp.name}
                    </h3>
                    <p className="mt-2 flex items-start gap-2 text-xs text-amber-100/90">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-400" />
                      {camp.address}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-stone-300">
                      {camp.details}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Transit Hub & 4x4 Fleet */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-amber-400/25 bg-[#162C22] p-6 sm:p-8">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                      Private 4x4 Fleet &amp; Transfers
                    </span>
                    <h3 className="mt-1 font-serif text-2xl font-bold text-white">
                      Seamless Transit from IXB &amp; NJP
                    </h3>
                  </div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-white">
                    <Truck className="h-5 w-5" />
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  {TRANSIT_ROUTES.map((route) => (
                    <div
                      key={route.to}
                      className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-black/25 px-4 py-3.5"
                    >
                      <div>
                        <p className="text-sm font-bold text-white">
                          {route.from} <span className="text-amber-400">→</span> {route.to}
                        </p>
                        <p className="mt-0.5 text-xs text-stone-300">{route.via}</p>
                      </div>
                      <span className="shrink-0 rounded-full bg-amber-500/20 px-3 py-1 text-xs font-bold text-amber-300">
                        {route.time}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                  <p className="text-xs text-stone-300">
                    Bolero, Scorpio &amp; Vintage Land Rovers with veteran hill drivers.
                  </p>
                  <a
                    href={`tel:${COMPANY_INFO.phoneRaw}`}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-4 py-2 text-xs font-bold text-white hover:from-amber-600 hover:to-orange-700"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    Book Cab / Transfer
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY DESTINATION PACKERS + TRAVELLER STORIES */}
      <section id="stories" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
            The Destination Packers Distinction
          </span>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#14231C] sm:text-5xl">
            Why Discerning Travelers Choose Our Trails
          </h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Compass,
              title: 'Born in the Foothills',
              desc: 'Local ground team based in Siliguri & Chopra who know every ridge, permit desk, and shortcut.',
            },
            {
              icon: Sparkles,
              title: 'Uncommercial Trails',
              desc: 'We bypass crowded tourist corridors in favor of pine-clad hamlets and quiet valley sanctuaries.',
            },
            {
              icon: Home,
              title: 'Audited Warm Stays',
              desc: 'Clean western washrooms, warm blankets, solar backups, and organic home-cooked meals.',
            },
            {
              icon: HeartHandshake,
              title: 'Transparent Tariffs',
              desc: 'Zero middleman markups—over 85% of your trip spend directly supports local village hosts.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-amber-200/80 bg-white p-6 shadow-sm"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-amber-100 to-orange-100 text-orange-600">
                <item.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-serif text-xl font-bold text-[#14231C]">{item.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#3F5347]">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="mt-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
                Voices From The Trail
              </span>
              <h3 className="mt-1 font-serif text-3xl font-semibold text-[#14231C]">
                Himalayan Memories Written In Light
              </h3>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-4 py-1.5 text-xs font-bold text-[#14231C]">
              <Award className="h-4 w-4 text-orange-600" />
              4.9 / 5.0 Verified Traveller Rating
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.author}
                className="flex flex-col justify-between rounded-3xl border border-amber-200/80 bg-white p-6 shadow-sm"
              >
                <div>
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="mt-4 font-serif text-lg italic leading-relaxed text-[#14231C]">
                    “{t.quote}”
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-amber-100 pt-4">
                  <div>
                    <p className="text-sm font-bold text-[#14231C]">{t.author}</p>
                    <p className="text-xs text-[#556B5E]">{t.trip}</p>
                  </div>
                  <span className="text-[11px] font-semibold text-orange-600">{t.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CUSTOM ITINERARY & CALLBACK SECTION */}
      <section
        ref={inquiryRef}
        className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8"
      >
        <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#102019] via-[#152920] to-[#1E2F25] p-6 text-white shadow-2xl sm:p-10 lg:p-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <span className="inline-block rounded-full bg-amber-500/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                Human Expedition Planners
              </span>
              <h2 className="mt-4 font-serif text-3xl font-semibold text-white sm:text-5xl">
                Ready for Starlit Ridges &amp; Fireplace Nights?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-stone-300 sm:text-base">
                Talk directly with our Siliguri &amp; Chopra planners. We suggest seasonal offbeat
                routes, arrange 4x4 pickups from Bagdogra/NJP, and lock verified family cottages
                within minutes.
              </p>

              <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold text-amber-200">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5">
                  <ShieldCheck className="h-4 w-4 text-amber-400" />
                  24/7 Ground Escort
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5">
                  <CheckCircle2 className="h-4 w-4 text-amber-400" />
                  Zero Hidden Surcharges
                </span>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition hover:from-amber-600 hover:to-orange-700"
                >
                  <Phone className="h-4 w-4" />
                  Call {COMPANY_INFO.phoneDisplay}
                </a>
                <a
                  href={`https://wa.me/${COMPANY_INFO.phoneRaw}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
                >
                  <MessageCircle className="h-4 w-4 text-amber-300" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            {/* Form Card */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl bg-[#FFFBF4] p-6 text-[#14231C] shadow-xl sm:p-8">
                <h3 className="font-serif text-2xl font-bold text-[#14231C]">
                  Request Callback &amp; Custom Plan
                </h3>
                <p className="mt-1 text-xs text-[#556B5E]">
                  Share your preferred region &amp; dates — we’ll craft a personalized itinerary.
                </p>

                {formSubmitted ? (
                  <div className="mt-6 rounded-2xl border border-amber-300 bg-amber-50 p-6 text-center">
                    <CheckCircle2 className="mx-auto h-10 w-10 text-orange-600" />
                    <h4 className="mt-3 font-serif text-2xl font-bold text-[#14231C]">
                      Inquiry Ready!
                    </h4>
                    <p className="mt-1 text-xs text-[#3F5347]">
                      Thank you, {formName || 'Traveler'}. Click below to send this directly to{' '}
                      {COMPANY_INFO.owner} on WhatsApp for instant confirmation, or expect a call
                      at {formPhone}.
                    </p>
                    <div className="mt-4 flex flex-wrap justify-center gap-3">
                      <a
                        href={whatsappInquiryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-5 py-2.5 text-xs font-bold text-white shadow"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Send on WhatsApp Now
                      </a>
                      <button
                        onClick={() => setFormSubmitted(false)}
                        className="cursor-pointer rounded-full border border-amber-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#14231C]"
                      >
                        Edit Details
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="mt-5 space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="text-[11px] font-bold uppercase tracking-wider text-orange-700">
                          Your Full Name
                        </label>
                        <input
                          type="text"
                          required
                          value={formName}
                          onChange={(e) => setFormName(e.target.value)}
                          placeholder="e.g. Ananya Sen"
                          className="mt-1 w-full rounded-xl border border-amber-200 bg-white px-3.5 py-2.5 text-sm focus:border-orange-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold uppercase tracking-wider text-orange-700">
                          WhatsApp / Phone
                        </label>
                        <input
                          type="tel"
                          required
                          value={formPhone}
                          onChange={(e) => setFormPhone(e.target.value)}
                          placeholder="+91 98300 00000"
                          className="mt-1 w-full rounded-xl border border-amber-200 bg-white px-3.5 py-2.5 text-sm focus:border-orange-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="text-[11px] font-bold uppercase tracking-wider text-orange-700">
                          Preferred Circuit
                        </label>
                        <select
                          value={formRegion}
                          onChange={(e) => setFormRegion(e.target.value)}
                          className="mt-1 w-full rounded-xl border border-amber-200 bg-white px-3.5 py-2.5 text-sm focus:border-orange-500 focus:outline-none"
                        >
                          <option>North Bengal &amp; Darjeeling</option>
                          <option>Sittong &amp; Chatakpur</option>
                          <option>Sandakphu &amp; Phalut</option>
                          <option>Kalimpong (Rishikhola / Sillery)</option>
                          <option>Sikkim (Yuksom / Barong)</option>
                          <option>Meghalaya Offbeat</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-[11px] font-bold uppercase tracking-wider text-orange-700">
                          Travel Window
                        </label>
                        <select
                          value={formMonth}
                          onChange={(e) => setFormMonth(e.target.value)}
                          className="mt-1 w-full rounded-xl border border-amber-200 bg-white px-3.5 py-2.5 text-sm focus:border-orange-500 focus:outline-none"
                        >
                          <option>October – December</option>
                          <option>January – February</option>
                          <option>March – May</option>
                          <option>June – September</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-[11px] font-bold uppercase tracking-wider text-orange-700">
                        Group Size &amp; Notes (Optional)
                      </label>
                      <input
                        type="text"
                        value={formNotes}
                        onChange={(e) => setFormNotes(e.target.value)}
                        placeholder="e.g. 4 adults, 3N/4D from NJP, need riverside homestay"
                        className="mt-1 w-full rounded-xl border border-amber-200 bg-white px-3.5 py-2.5 text-sm focus:border-orange-500 focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition hover:from-amber-600 hover:to-orange-700"
                    >
                      <Send className="h-4 w-4" />
                      Send Homestay &amp; Trip Inquiry
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FOOTER */}
      <footer className="border-t border-amber-200/80 bg-[#FEF6E6] py-12 text-[#14231C]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3">
                <img
                  src="/images/logo.png"
                  alt="Destination Packers"
                  className="h-12 w-12 object-contain"
                />
                <div>
                  <span className="font-serif text-xl font-bold text-[#14231C]">
                    Destination <span className="text-orange-600">Packers</span>
                  </span>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-amber-800">
                    Hidden Offbeats
                  </p>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#3F5347]">
                {COMPANY_INFO.slogan} Unlocking authentic homestays and mountain trails across the
                Eastern Himalayas &amp; Northeast India.
              </p>
            </div>

            {/* Ground Basecamps */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-orange-700">
                Ground Basecamps
              </h4>
              <ul className="mt-3 space-y-3 text-xs text-[#3F5347]">
                {COMPANY_INFO.basecamps.map((camp) => (
                  <li key={camp.name} className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-600" />
                    <div>
                      <p className="font-bold text-[#14231C]">{camp.name}</p>
                      <p>{camp.address}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Connect */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-orange-700">
                Quick Connect
              </h4>
              <ul className="mt-3 space-y-2.5 text-xs text-[#3F5347]">
                <li>
                  <a
                    href={`tel:${COMPANY_INFO.phoneRaw}`}
                    className="inline-flex items-center gap-2 font-semibold text-[#14231C] hover:text-orange-600"
                  >
                    <Phone className="h-3.5 w-3.5 text-orange-600" />
                    {COMPANY_INFO.phoneDisplay} ({COMPANY_INFO.owner})
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="inline-flex items-center gap-2 hover:text-orange-600"
                  >
                    <Mail className="h-3.5 w-3.5 text-orange-600" />
                    {COMPANY_INFO.email}
                  </a>
                </li>
                <li className="inline-flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 text-orange-600" />
                  {COMPANY_INFO.hours}
                </li>
              </ul>
            </div>

            {/* Himalayan Footprint */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-orange-700">
                Regions Covered
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {COMPANY_INFO.regionsCovered.map((r) => (
                  <button
                    key={r}
                    onClick={() => {
                      setSelectedRegion(r as RegionKey);
                      destinationsRef.current?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="cursor-pointer rounded-full border border-amber-300 bg-white px-3 py-1 text-[11px] font-semibold text-[#14231C] transition hover:border-orange-500 hover:bg-amber-100"
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-amber-200/80 pt-6 text-xs text-[#556B5E] sm:flex-row">
            <p>© {new Date().getFullYear()} Destination Packers. All rights reserved.</p>
            <p>Crafted for Responsible &amp; Offbeat Mountain Travel</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Quick Button */}
      <a
        href={`https://wa.me/${COMPANY_INFO.phoneRaw}?text=${encodeURIComponent(
          'Hi Destination Packers! I would like to plan an offbeat trip.'
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-4 py-3 text-xs font-bold text-white shadow-xl shadow-orange-600/30 transition hover:scale-105"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="h-4 w-4" />
        <span className="hidden sm:inline">WhatsApp Us</span>
      </a>

      {/* Interactive Pop-up Modals */}
      <PackageModal pkg={activePackage} onClose={() => setActivePackage(null)} />
      <LightboxModal
        photos={filteredGallery}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
}

export default App;
