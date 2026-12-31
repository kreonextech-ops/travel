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
  ExternalLink,
  HeartHandshake,
  Home,
  Mail,
  MapPin,
  MessageCircle,
  Mountain,
  Phone,
  Play,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  ThumbsUp,
  Truck,
  X,
} from 'lucide-react';
import {
  COMPANY_INFO,
  GALLERY_PHOTOS,
  PlaceKey,
  RegionKey,
  TESTIMONIALS,
  TRAVEL_FORMS,
  TRAVEL_PACKAGES,
  TravelPackage,
  VIDEO_REVIEWS,
} from '../data/travelData';
import { Navbar } from './Navbar';
import { Hero, HeroStyleOption } from './Hero';
import { PackageModal } from './PackageModal';
import { LightboxModal } from './LightboxModal';

const REGION_TABS: RegionKey[] = [
  'All Regions',
  'Darjeeling',
  'Kalimpong',
  'Sandakphu',
  'Dooars',
  'Sikkim',
  'Meghalaya',
];

const GALLERY_PLACE_TABS: PlaceKey[] = [
  'All Places',
  'Sandakphu',
  'Majua',
  'Bijanbari',
  'Sukhiapokhri',
  'Sittong',
  'Jogighat',
  'Lamahatta',
  'Risheerhat',
  'Darjeeling (2 Min Mall Road)',
  'Darjeeling (10 Min Mall Road)',
  'Charkhol',
  'Pabong Valley',
  'Gangtok',
  'Gorumara (Dooars)',
  'Jaldapara',
  'Majestic Meghalaya',
];

export function App() {
  const [selectedRegion, setSelectedRegion] = useState<RegionKey>('All Regions');
  const [selectedStyle, setSelectedStyle] = useState<TravelPackage['style'] | 'All'>('All');
  const [activePackage, setActivePackage] = useState<TravelPackage | null>(null);

  const [galleryPlace, setGalleryPlace] = useState<PlaceKey>('All Places');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [feedbackModalOpen, setFeedbackModalOpen] = useState(false);
  const [memoryModalOpen, setMemoryModalOpen] = useState(false);

  // Share Your Memories Form State
  const [memoryName, setMemoryName] = useState('');
  const [memoryTrip, setMemoryTrip] = useState('');
  const [memoryRating, setMemoryRating] = useState(5);
  const [memoryExperience, setMemoryExperience] = useState('');
  const [memorySending, setMemorySending] = useState(false);
  const [memorySubmitted, setMemorySubmitted] = useState(false);
  const [memoryError, setMemoryError] = useState<string | null>(null);

  // Custom Inquiry Form State
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formRegion, setFormRegion] = useState('Darjeeling & Sittong');
  const [formMonth, setFormMonth] = useState('October – December');
  const [formNotes, setFormNotes] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formSending, setFormSending] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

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
    if (galleryPlace === 'All Places') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((p) => p.placeKey === galleryPlace);
  }, [galleryPlace]);

  const groupedGallery = useMemo(() => {
    const placeOrder = GALLERY_PLACE_TABS.filter(
      (p): p is Exclude<PlaceKey, 'All Places'> => p !== 'All Places'
    );
    const activePlaces =
      galleryPlace === 'All Places' ? placeOrder : [galleryPlace];
    return activePlaces
      .map((placeName) => ({
        placeName,
        photos: filteredGallery.filter((p) => p.placeKey === placeName),
      }))
      .filter((group) => group.photos.length > 0);
  }, [filteredGallery, galleryPlace]);

  const handleHeroSearch = (region: RegionKey, style: HeroStyleOption) => {
    if (style === 'Customize Trip') {
      if (region !== 'All Regions') {
        setFormRegion(region);
      }
      inquiryRef.current?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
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

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormSending(true);
    setFormError(null);
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formName,
          phone: formPhone,
          region: formRegion,
          month: formMonth,
          notes: formNotes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFormError(data.error || 'Could not send email.');
      } else {
        setFormSubmitted(true);
      }
    } catch {
      setFormError('Network error while sending inquiry. Please try WhatsApp.');
    } finally {
      setFormSending(false);
    }
  };

  const handleMemorySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMemorySending(true);
    setMemoryError(null);
    try {
      const res = await fetch('/api/memory', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: memoryName,
          trip: memoryTrip,
          rating: memoryRating,
          experience: memoryExperience,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMemoryError(data.error || 'Could not submit your memory.');
      } else {
        setMemorySubmitted(true);
      }
    } catch {
      setMemoryError('Network error while submitting. Please try again.');
    } finally {
      setMemorySending(false);
    }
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
                Explore
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* REAL GUEST REVIEWS (INFINITE MARQUEE) + FACEBOOK VIDEO STORIES (ABOVE ₹999 BANNER) */}
      <section id="stories" className="border-t border-amber-200/70 bg-[#FEF6E6] py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
                Voices From The Trail
              </span>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-[#14231C] sm:text-4xl">
                Himalayan Memories Written In Light
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => {
                  setMemorySubmitted(false);
                  setMemoryError(null);
                  setMemoryModalOpen(true);
                }}
                className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-orange-500/25 transition hover:from-amber-600 hover:to-orange-700"
              >
                <Star className="h-3.5 w-3.5 fill-white text-white" />
                Share Your Memories
              </button>
              <button
                onClick={() => setFeedbackModalOpen(true)}
                className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-full bg-[#14231C] px-5 py-2.5 text-xs font-bold text-amber-300 shadow transition hover:bg-[#1E352B]"
              >
                Read All {TESTIMONIALS.length} Reviews &amp; Videos
              </button>
            </div>
          </div>
        </div>

        {/* Infinite Marquee Reviews */}
        <div className="marquee-wrapper relative mt-7 overflow-hidden">
          <div className="animate-marquee gap-5 px-4">
            {[...TESTIMONIALS, ...TESTIMONIALS].map((t, idx) => (
              <div
                key={`${t.author}-${idx}`}
                className="flex w-80 shrink-0 flex-col justify-between rounded-3xl border border-amber-200/80 bg-white p-6 shadow-sm sm:w-96"
              >
                <p className="font-serif text-lg italic leading-relaxed text-[#14231C]">
                  “{t.quote}”
                </p>
                <div className="mt-5 border-t border-amber-100 pt-3.5">
                  <p className="text-sm font-bold text-[#14231C]">{t.author}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Facebook Video & Story Links */}
        <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-4 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-orange-700">
              <ThumbsUp className="h-3.5 w-3.5" />
              Facebook Video &amp; Client Review Stories
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {VIDEO_REVIEWS.map((vid) => (
              <a
                key={vid.id}
                href={vid.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pop-card group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-amber-200/80 bg-white p-3 shadow-sm"
              >
                <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl bg-[#102019]">
                  <img
                    src={vid.thumbnail}
                    alt={vid.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-108"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/35 transition group-hover:bg-black/20">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-600 text-white shadow-lg transition-transform group-hover:scale-110">
                      {vid.isPost ? (
                        <ThumbsUp className="h-4 w-4" />
                      ) : (
                        <Play className="ml-0.5 h-4 w-4 fill-current" />
                      )}
                    </span>
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-orange-600">
                    {vid.trip}
                  </p>
                  <h3 className="mt-0.5 line-clamp-2 font-serif text-base font-bold leading-snug text-[#14231C] group-hover:text-orange-600">
                    {vid.title}
                  </h3>
                  <p className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-[#3F5347]">
                    {vid.isPost ? 'Read Review on Facebook' : 'Watch on Facebook'}
                    <ExternalLink className="h-3 w-3 text-orange-600" />
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FULL-WIDTH STARTING PRICE HIGHLIGHT SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-r from-amber-500 via-orange-500 to-orange-600 py-10 text-white shadow-inner sm:py-14">
        <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-yellow-300/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-amber-900/20 blur-3xl" />

        <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 lg:flex-row lg:px-8 lg:text-left">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#102019]/25 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-amber-100 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-yellow-300" />
              Direct Village &amp; Homestay Rates
            </span>
            <h2 className="mt-3 font-serif text-3xl font-bold leading-tight text-white sm:text-5xl">
              Packages Starting at{' '}
              <span className="underline decoration-yellow-300 decoration-4 underline-offset-4">
                ₹999
              </span>{' '}
              <span className="text-2xl font-medium text-amber-100 sm:text-3xl">
                per person / day only
              </span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-amber-50/95 sm:text-base">
              Verified mountain homestays, wholesome home-cooked meals &amp; soulful offbeat
              experiences across Darjeeling, Kalimpong, Sandakphu, Dooars, Sikkim &amp; Meghalaya.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <button
              onClick={scrollToInquiry}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#102019] px-7 py-3.5 text-sm font-bold text-amber-300 shadow-xl transition hover:bg-[#193227] active:scale-95"
            >
              Book at ₹999/day
              <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href={`https://wa.me/${COMPANY_INFO.phoneRaw}?text=${encodeURIComponent(
                'Hi Destination Packers! I want to know more about packages starting at ₹999 per person/day.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-white/80 bg-white/15 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white hover:text-orange-600"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Enquiry
            </a>
          </div>
        </div>
      </section>

      {/* 2. DESTINATIONS & HIDDEN TRAILS (EDITORIAL CARDS, NO PRICING CLUTTER) */}
      <section
        id="destinations"
        ref={destinationsRef}
        className="border-y border-amber-200/60 bg-gradient-to-b from-[#FEF6E6] to-[#FFFBF4] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
                Where We Take You
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#14231C] sm:text-5xl">
                Destinations &amp; Hidden Trails
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[#3F5347]">
                Select a destination to pop open photos, highlights, and seasonal details.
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
                We can custom-craft any route across Darjeeling, Kalimpong, Sandakphu, Dooars, Sikkim, or Meghalaya!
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
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {filteredPackages.map((pkg) => (
                <article
                  key={pkg.id}
                  onClick={() => setActivePackage(pkg)}
                  className="pop-card group flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-amber-200/80 bg-white shadow-sm"
                >
                  {/* Clean Photo */}
                  <div className="relative h-52 overflow-hidden bg-stone-200">
                    <img
                      src={pkg.heroImage}
                      alt={pkg.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <span className="absolute left-3.5 top-3.5 rounded-full bg-[#102019]/85 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-300 backdrop-blur-sm">
                      {pkg.region}
                    </span>
                    <span className="absolute bottom-3 left-3.5 inline-flex items-center gap-1 text-xs font-medium text-white/95">
                      <MapPin className="h-3.5 w-3.5 text-amber-300" />
                      {pkg.location}
                    </span>
                  </div>

                  {/* Clean Card Body */}
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-serif text-xl font-bold leading-snug text-[#14231C] transition-colors group-hover:text-orange-600">
                      {pkg.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#3F5347]">
                      {pkg.subtitle}
                    </p>

                    <div className="mt-auto flex items-center justify-between pt-4 text-xs font-bold text-orange-600">
                      <span>{pkg.bestSeason}</span>
                      <span className="inline-flex items-center gap-1 transition-transform group-hover:translate-x-1">
                        Explore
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
            {GALLERY_PLACE_TABS.map((place) => (
              <button
                key={place}
                onClick={() => setGalleryPlace(place)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition ${
                  galleryPlace === place
                    ? 'bg-[#14231C] text-amber-300 shadow'
                    : 'border border-amber-200 bg-white text-[#14231C] hover:bg-amber-50'
                }`}
              >
                {place}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 space-y-12">
          {groupedGallery.map((group) => (
            <div key={group.placeName}>
              <div className="mb-4 flex items-center justify-between border-b border-amber-200/70 pb-2.5">
                <h3 className="flex items-center gap-2 font-serif text-2xl font-semibold text-[#14231C]">
                  <MapPin className="h-5 w-5 text-orange-600" />
                  {group.placeName}
                </h3>
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-orange-700">
                  {group.photos.length} Photos
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {group.photos.map((photo) => {
                  const flatIndex = filteredGallery.findIndex((p) => p.id === photo.id);
                  return (
                    <button
                      key={photo.id}
                      onClick={() => setLightboxIndex(flatIndex)}
                      aria-label={`View ${photo.title}`}
                      className="pop-card group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-2xl border border-amber-200/70 bg-stone-200 text-left"
                    >
                      <img
                        src={photo.src}
                        alt={photo.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-108"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent transition-colors group-hover:from-black/80" />
                      <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-[#102019]/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-300 backdrop-blur-sm">
                        <MapPin className="h-3 w-3" />
                        {photo.placeKey}
                      </span>
                      <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-amber-300 opacity-0 backdrop-blur-sm transition-all group-hover:opacity-100">
                        <Expand className="h-4 w-4" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. OUR SILIGURI OFFICE */}
      <section
        id="offices"
        className="bg-[#102019] py-16 text-white sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <span className="inline-block rounded-full border border-amber-400/40 bg-amber-500/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                Local Team · Siliguri
              </span>
              <h2 className="mt-4 font-serif text-3xl font-semibold text-white sm:text-5xl">
                Our Office in Siliguri
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-stone-300 sm:text-base">
                Our team works directly from Shivmandir, Siliguri. We personally check every
                homestay and look after your entire journey from arrival to return.
              </p>

              <div className="mt-8">
                {COMPANY_INFO.offices.map((office) => (
                  <div
                    key={office.name}
                    className="rounded-2xl border border-amber-400/25 bg-white/5 p-5 backdrop-blur-sm"
                  >
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                      {office.tag}
                    </span>
                    <h3 className="mt-1 font-serif text-xl font-bold text-white">
                      {office.name}
                    </h3>
                    <p className="mt-2 flex items-start gap-2 text-xs text-amber-100/90">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-400" />
                      {office.address}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-stone-300">
                      {office.details}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Simple 4-Step Trip Planning Card */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-amber-400/25 bg-[#162C22] p-6 sm:p-8">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                    Personal Trip Planning
                  </span>
                  <h3 className="mt-1 font-serif text-2xl font-bold text-white sm:text-3xl">
                    How We Plan Your Trip
                  </h3>
                </div>

                <div className="mt-6 space-y-3">
                  {[
                    {
                      step: '01',
                      title: 'Share Your Dates & Places',
                      desc: 'Tell us when you are travelling and which hills or villages you want to see.',
                    },
                    {
                      step: '02',
                      title: 'Verified Village Homestays',
                      desc: 'We match you with clean, welcoming family-run stays with great mountain views.',
                    },
                    {
                      step: '03',
                      title: 'Comfortable Local Travel',
                      desc: 'Easy pickups from Bagdogra Airport or NJP Station with experienced local drivers.',
                    },
                    {
                      step: '04',
                      title: 'Direct Support Throughout',
                      desc: 'Our Siliguri team stays just one phone call away during your whole trip.',
                    },
                  ].map((item) => (
                    <div
                      key={item.step}
                      className="flex items-start gap-4 rounded-2xl border border-white/10 bg-black/25 px-4 py-3.5"
                    >
                      <span className="mt-0.5 shrink-0 rounded-full bg-amber-500/20 px-2.5 py-1 text-xs font-bold text-amber-300">
                        {item.step}
                      </span>
                      <div>
                        <p className="text-sm font-bold text-white">{item.title}</p>
                        <p className="mt-0.5 text-xs text-stone-300">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                  <p className="text-xs text-stone-300">
                    Talk directly with {COMPANY_INFO.owner} for custom dates.
                  </p>
                  <a
                    href={`tel:${COMPANY_INFO.phoneRaw}`}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-5 py-2.5 text-xs font-bold text-white hover:from-amber-600 hover:to-orange-700"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    Call {COMPANY_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY DESTINATION PACKERS */}
      <section id="why-us" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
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
              desc: 'Local team based in Siliguri who know every ridge, permit desk, and shortcut.',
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
                Talk directly with our Siliguri planners. We suggest seasonal offbeat
                routes, arrange station or airport pickups, and lock verified family cottages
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
                      Inquiry Sent!
                    </h4>
                    <p className="mt-1 text-xs text-[#3F5347]">
                      Thank you, {formName || 'Traveler'}. Your inquiry has been emailed to our
                      team, and we’ll call you at {formPhone}. You can also message{' '}
                      {COMPANY_INFO.owner} on WhatsApp for instant confirmation.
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
                          <option>Darjeeling &amp; Sittong</option>
                          <option>Sandakphu &amp; Majua</option>
                          <option>Kalimpong (Charkhol / Pabong)</option>
                          <option>Dooars (Gorumara / Jaldapara)</option>
                          <option>Sikkim (Gangtok)</option>
                          <option>Majestic Meghalaya</option>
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

                    {formError && (
                      <p className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-medium text-red-700">
                        {formError}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={formSending}
                      className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition hover:from-amber-600 hover:to-orange-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <Send className="h-4 w-4" />
                      {formSending ? 'Sending Inquiry...' : 'Send Homestay & Trip Inquiry'}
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

            {/* Our Office */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-orange-700">
                Our Office
              </h4>
              <ul className="mt-3 space-y-3 text-xs text-[#3F5347]">
                {COMPANY_INFO.offices.map((office) => (
                  <li key={office.name} className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-600" />
                    <div>
                      <p className="font-bold text-[#14231C]">{office.name}</p>
                      <p>{office.address}</p>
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

      {/* Floating WhatsApp Icon Button */}
      <a
        href={`https://wa.me/${COMPANY_INFO.phoneRaw}?text=${encodeURIComponent(
          'Hi Destination Packers! I would like to plan an offbeat trip.'
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-black/25 transition-transform hover:scale-110 active:scale-95"
        aria-label="Chat on WhatsApp"
      >
        <svg
          viewBox="0 0 32 32"
          className="h-7 w-7 fill-current"
          aria-hidden="true"
        >
          <path d="M16.04 2.67c-7.37 0-13.36 5.99-13.36 13.36 0 2.35.61 4.65 1.78 6.68L2.58 29.5l6.97-1.83a13.31 13.31 0 0 0 6.49 1.69h.01c7.36 0 13.35-5.99 13.35-13.36 0-3.57-1.39-6.92-3.91-9.44a13.28 13.28 0 0 0-9.45-3.89Zm7.77 18.97c-.33.93-1.91 1.78-2.64 1.89-.68.1-1.54.14-2.49-.16-.58-.18-1.32-.43-2.27-.84-4-1.73-6.61-5.78-6.81-6.05-.2-.27-1.62-2.16-1.62-4.12 0-1.96 1.03-2.92 1.39-3.32.36-.4.79-.5 1.06-.5.26 0 .53 0 .76.01.24.01.57-.09.89.68.33.79 1.12 2.74 1.22 2.94.1.2.17.43.03.7-.13.27-.2.43-.4.66-.2.23-.42.52-.6.7-.2.2-.41.41-.18.81.23.4 1.03 1.7 2.21 2.75 1.52 1.35 2.8 1.77 3.2 1.97.4.2.63.17.86-.1.23-.27.99-1.16 1.26-1.55.26-.4.53-.33.89-.2.36.13 2.31 1.09 2.71 1.29.4.2.66.3.76.46.1.17.1.96-.23 1.89Z" />
        </svg>
      </a>

      {/* Interactive Pop-up Modals */}
      <PackageModal pkg={activePackage} onClose={() => setActivePackage(null)} />
      <LightboxModal
        photos={filteredGallery}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />

      {/* Guest Feedback & Video Reviews Popup Modal */}
      {feedbackModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm animate-fade-in"
          onClick={() => setFeedbackModalOpen(false)}
        >
          <div
            className="animate-modal-pop relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-amber-200 bg-[#FFFBF4] p-6 text-[#14231C] shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setFeedbackModalOpen(false)}
              aria-label="Close feedback popup"
              className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-amber-200 bg-white text-[#14231C] transition hover:bg-orange-600 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-orange-700">
              <ThumbsUp className="h-3.5 w-3.5" />
              100% Recommend · Facebook Reviews
            </span>
            <h3 className="mt-2 font-serif text-2xl font-bold text-[#14231C] sm:text-3xl">
              Verified Guest Feedback &amp; Videos
            </h3>

            {/* Video Links */}
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {VIDEO_REVIEWS.map((vid) => (
                <a
                  key={vid.id}
                  href={vid.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group overflow-hidden rounded-2xl border border-amber-200 bg-white shadow-sm transition hover:border-orange-400"
                >
                  <div className="relative h-28 overflow-hidden bg-[#102019]">
                    <img
                      src={vid.thumbnail}
                      alt={vid.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/35">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-600 text-white shadow-lg">
                        {vid.isPost ? (
                          <ThumbsUp className="h-4 w-4" />
                        ) : (
                          <Play className="ml-0.5 h-4 w-4 fill-current" />
                        )}
                      </span>
                    </div>
                  </div>
                  <div className="p-3">
                    <p className="line-clamp-2 text-xs font-bold text-[#14231C] group-hover:text-orange-600">
                      {vid.title}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-orange-600">
                      {vid.isPost ? 'Read Review' : 'Watch Video'}
                      <ExternalLink className="h-3 w-3" />
                    </p>
                  </div>
                </a>
              ))}
            </div>

            {/* 5 Written Reviews */}
            <div className="mt-6 space-y-3">
              {TESTIMONIALS.map((t) => (
                <div
                  key={t.author}
                  className="rounded-2xl border border-amber-200/80 bg-white p-4 shadow-sm"
                >
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-100 text-xs font-bold text-orange-700">
                      {t.author.charAt(0)}
                    </span>
                    <p className="text-sm font-bold text-[#14231C]">{t.author}</p>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#2A3F34]">“{t.quote}”</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Share Your Memories Modal */}
      {memoryModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm animate-fade-in"
          onClick={() => setMemoryModalOpen(false)}
        >
          <div
            className="animate-modal-pop relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-amber-200 bg-[#FFFBF4] p-6 text-[#14231C] shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setMemoryModalOpen(false)}
              aria-label="Close share memories modal"
              className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-amber-200 bg-white text-[#14231C] transition hover:bg-orange-600 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-orange-700">
              <Star className="h-3.5 w-3.5 fill-orange-600 text-orange-600" />
              Guestbook &amp; Stories
            </span>
            <h3 className="mt-2 font-serif text-2xl font-bold text-[#14231C] sm:text-3xl">
              Share Your Memories
            </h3>
            <p className="mt-1 text-xs text-[#556B5E]">
              Tell us about your trip with Destination Packers and rate your experience.
            </p>

            {memorySubmitted ? (
              <div className="mt-6 rounded-2xl border border-amber-300 bg-amber-50 p-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-orange-600" />
                <h4 className="mt-3 font-serif text-2xl font-bold text-[#14231C]">
                  Thank You for Sharing!
                </h4>
                <p className="mt-1 text-xs text-[#3F5347]">
                  Your {memoryRating}-star experience has been sent to our team. We truly
                  appreciate your memories with Destination Packers!
                </p>
                <button
                  onClick={() => {
                    setMemoryName('');
                    setMemoryTrip('');
                    setMemoryRating(5);
                    setMemoryExperience('');
                    setMemorySubmitted(false);
                    setMemoryModalOpen(false);
                  }}
                  className="mt-4 cursor-pointer rounded-full bg-[#14231C] px-6 py-2.5 text-xs font-bold text-amber-300"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleMemorySubmit} className="mt-5 space-y-4">
                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-orange-700">
                    Your Rating
                  </label>
                  <div className="mt-1.5 flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setMemoryRating(star)}
                        aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
                        className="cursor-pointer rounded-lg p-1 transition-transform hover:scale-110"
                      >
                        <Star
                          className={`h-7 w-7 ${
                            star <= memoryRating
                              ? 'fill-amber-400 text-amber-500'
                              : 'text-stone-300'
                          }`}
                        />
                      </button>
                    ))}
                    <span className="ml-2 text-xs font-bold text-[#14231C]">
                      {memoryRating} / 5
                    </span>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-[11px] font-bold uppercase tracking-wider text-orange-700">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={memoryName}
                      onChange={(e) => setMemoryName(e.target.value)}
                      placeholder="e.g. Riya Chatterjee"
                      className="mt-1 w-full rounded-xl border border-amber-200 bg-white px-3.5 py-2.5 text-sm focus:border-orange-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold uppercase tracking-wider text-orange-700">
                      Place Visited (Optional)
                    </label>
                    <input
                      type="text"
                      value={memoryTrip}
                      onChange={(e) => setMemoryTrip(e.target.value)}
                      placeholder="e.g. Sittong, Sandakphu"
                      className="mt-1 w-full rounded-xl border border-amber-200 bg-white px-3.5 py-2.5 text-sm focus:border-orange-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-orange-700">
                    Your Experience &amp; Memories
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={memoryExperience}
                    onChange={(e) => setMemoryExperience(e.target.value)}
                    placeholder="Share how your stay, food, cab, and mountain journey went..."
                    className="mt-1 w-full rounded-xl border border-amber-200 bg-white px-3.5 py-2.5 text-sm focus:border-orange-500 focus:outline-none"
                  />
                </div>

                {memoryError && (
                  <p className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-medium text-red-700">
                    {memoryError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={memorySending}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition hover:from-amber-600 hover:to-orange-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {memorySending ? 'Sending Memory...' : 'Submit Your Memory'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
