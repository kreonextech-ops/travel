'use client';

import { useState } from 'react';
import { ArrowRight, Calendar, Compass, MapPin, ShieldCheck, Sparkles, Truck, Users } from 'lucide-react';
import { RegionKey, TravelPackage } from '../data/travelData';

interface HeroProps {
  onSearch: (region: RegionKey, style: TravelPackage['style'] | 'All') => void;
}

const REGIONS: RegionKey[] = [
  'All Regions',
  'North Bengal',
  'Darjeeling',
  'Kalimpong',
  'Sikkim',
  'Sandakphu',
  'Meghalaya',
];

const STYLES: Array<TravelPackage['style'] | 'All'> = [
  'All',
  'Homestay',
  'Trek',
  'River & Forest',
  'Heritage & Glamping',
];

export function Hero({ onSearch }: HeroProps) {
  const [region, setRegion] = useState<RegionKey>('All Regions');
  const [style, setStyle] = useState<TravelPackage['style'] | 'All'>('All');
  const [season, setSeason] = useState('Oct – Dec (Clear Peaks)');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(region, style);
  };

  return (
    <section className="relative overflow-hidden bg-[#0F2018] text-white">
      {/* Background Image with Atmospheric Overlay */}
      <div className="absolute inset-0">
        <img
          src="/images/places/place-11.jpg"
          alt="Kanchenjunga snow peaks above Darjeeling hills"
          className="h-full w-full object-cover object-center scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0D1B14]/50 via-[#0F2018]/30 to-[#0D1B14]/75" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D1B14]/65 via-[#0D1B14]/25 to-transparent" />
        <div className="absolute -top-24 right-0 h-96 w-96 rounded-full bg-amber-500/15 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-orange-600/15 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8">
        {/* Top Pill */}
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-500/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300 backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-amber-400" />
            Authentic Eastern Himalayas &amp; Northeast Collective
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs text-amber-100/90">
            <MapPin className="h-3.5 w-3.5 text-orange-400" />
            Ground Basecamps: Siliguri &amp; Chopra
          </span>
        </div>

        {/* Main Editorial Headline */}
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h1 className="font-serif text-4xl font-semibold leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-[4.25rem]">
              Explore The{' '}
              <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-400 to-orange-400">
                Unmapped
              </span>{' '}
              Himalayas &amp; Soulful Offbeats.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-stone-200/90 sm:text-lg">
              Skip crowded mall roads. Destination Packers curates verified village homestays,
              Sittong orange orchards, Sandakphu 4x4 expeditions, and tranquil trails across
              North Bengal, Darjeeling, Sikkim, Kalimpong &amp; Meghalaya.
            </p>
          </div>

          <div className="lg:col-span-4 lg:pb-2">
            <div className="rounded-2xl border border-amber-400/25 bg-white/8 p-4 backdrop-blur-md">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-300">
                Our Philosophy
              </p>
              <p className="mt-1.5 font-serif text-xl italic text-amber-50">
                “Your every footprint makes lasting memories in hidden offbeats.”
              </p>
              <p className="mt-2 text-xs text-stone-300">
                Curated directly by Sujoy Ghosh &amp; our local mountain team.
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Search / Filter Bar */}
        <form
          onSubmit={handleSubmit}
          className="mt-10 rounded-2xl border border-amber-300/30 bg-[#FFFBF4] p-3 text-[#14231C] shadow-2xl shadow-black/40 sm:p-4"
        >
          <div className="grid gap-3 md:grid-cols-12 md:items-center">
            <div className="md:col-span-4 rounded-xl border border-amber-200/80 bg-amber-50/50 px-3.5 py-2.5">
              <label className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-orange-700">
                <MapPin className="h-3.5 w-3.5" />
                Destination / Region
              </label>
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value as RegionKey)}
                className="mt-1 w-full bg-transparent text-sm font-semibold text-[#14231C] focus:outline-none cursor-pointer"
              >
                {REGIONS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3 rounded-xl border border-amber-200/80 bg-amber-50/50 px-3.5 py-2.5">
              <label className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-orange-700">
                <Compass className="h-3.5 w-3.5" />
                Trip Style
              </label>
              <select
                value={style}
                onChange={(e) => setStyle(e.target.value as TravelPackage['style'] | 'All')}
                className="mt-1 w-full bg-transparent text-sm font-semibold text-[#14231C] focus:outline-none cursor-pointer"
              >
                {STYLES.map((s) => (
                  <option key={s} value={s}>
                    {s === 'All' ? 'All Travel Styles' : s}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3 rounded-xl border border-amber-200/80 bg-amber-50/50 px-3.5 py-2.5">
              <label className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-orange-700">
                <Calendar className="h-3.5 w-3.5" />
                Season Window
              </label>
              <select
                value={season}
                onChange={(e) => setSeason(e.target.value)}
                className="mt-1 w-full bg-transparent text-sm font-semibold text-[#14231C] focus:outline-none cursor-pointer"
              >
                <option>Oct – Dec (Clear Peaks)</option>
                <option>Jan – Feb (Winter &amp; Oranges)</option>
                <option>Mar – May (Rhododendrons)</option>
                <option>Jun – Sep (Monsoon Mist)</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-5 py-4 text-sm font-bold text-white shadow-lg shadow-orange-500/30 transition-all hover:from-amber-600 hover:to-orange-700 active:scale-95"
              >
                Find Trips
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </form>

        {/* 4 Trust Badges */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {[
            { icon: ShieldCheck, title: '100% Verified Stays', sub: 'Personally audited family homestays' },
            { icon: Users, title: 'Local Guides Only', sub: 'Siliguri & Chopra mountain crew' },
            { icon: Sparkles, title: 'Zero Hidden Tariffs', sub: 'Direct village & cab pricing' },
            { icon: Truck, title: 'Private 4x4 Fleet', sub: 'Bolero, Scorpio & Land Rovers' },
          ].map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-3.5 backdrop-blur-sm"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-amber-400/25 to-orange-500/25 text-amber-300">
                <item.icon className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-amber-100 sm:text-sm">{item.title}</p>
                <p className="mt-0.5 text-[11px] text-stone-300/80">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
