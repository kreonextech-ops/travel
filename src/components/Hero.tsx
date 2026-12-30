'use client';

import { useState } from 'react';
import { ArrowRight, Calendar, Compass, MapPin } from 'lucide-react';
import { RegionKey, TravelPackage } from '../data/travelData';

export type HeroStyleOption = TravelPackage['style'] | 'All' | 'Customize Trip';

interface HeroProps {
  onSearch: (region: RegionKey, style: HeroStyleOption) => void;
}

const REGIONS: RegionKey[] = [
  'All Regions',
  'Darjeeling',
  'Kalimpong',
  'Sandakphu',
  'Dooars',
  'Sikkim',
  'Meghalaya',
];

const STYLES: HeroStyleOption[] = [
  'All',
  'Homestay',
  'Trek',
  'River & Forest',
  'Heritage & Glamping',
  'Customize Trip',
];

export function Hero({ onSearch }: HeroProps) {
  const [region, setRegion] = useState<RegionKey>('All Regions');
  const [style, setStyle] = useState<HeroStyleOption>('All');
  const [season, setSeason] = useState('Oct – Dec (Clear Peaks)');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(region, style);
  };

  return (
    <>
      {/* Clean Hero Banner with Unobstructed Kanchenjunga Vista */}
      <section className="relative flex min-h-[76vh] items-end overflow-hidden bg-[#0F2018] text-white sm:min-h-[85vh] lg:min-h-[88vh]">
        <div className="absolute inset-0">
          <img
            src="/images/places/place-11.jpg"
            alt="Kanchenjunga snow peaks above Darjeeling hills"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B14]/75 via-[#0F2018]/20 to-transparent" />
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-4 pb-10 pt-24 sm:px-6 sm:pb-14 lg:px-8">
          <div className="relative max-w-2xl">
            <div
              className="pointer-events-none absolute -inset-x-6 -inset-y-5 bg-[#0D1B14]/70 backdrop-blur-md"
              style={{
                maskImage: 'radial-gradient(ellipse at center, black 50%, transparent 85%)',
                WebkitMaskImage: 'radial-gradient(ellipse at center, black 50%, transparent 85%)',
              }}
            />
            <div className="relative">
            <p className="inline-flex items-center rounded-full border border-amber-300/70 bg-[#0D1B14]/70 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.22em] text-amber-200 shadow-lg backdrop-blur-sm sm:text-xs">
              Darjeeling · Kalimpong · Sandakphu · Dooars · Sikkim · Meghalaya
            </p>

            <h1 className="mt-3 font-serif text-3xl font-semibold leading-[1.08] tracking-tight text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)] sm:text-5xl lg:text-6xl">
              Explore The{' '}
              <span className="italic text-amber-300 drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]">
                Unmapped
              </span>{' '}
              Himalayas.
            </h1>

            <p className="mt-3 max-w-lg text-sm font-medium text-white/95 drop-shadow-[0_1px_6px_rgba(0,0,0,0.8)] sm:text-base">
              Verified village homestays, ridge treks &amp; soulful mountain journeys.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href="#destinations"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-white shadow-xl shadow-orange-600/40 ring-2 ring-amber-300/70 transition hover:from-amber-600 hover:via-orange-600 hover:to-red-600 sm:text-sm"
              >
                Explore Destinations
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trip Finder Bar Below Hero Section */}
      <div className="border-b border-amber-200/70 bg-[#FEF6E6] py-5 sm:py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-amber-200 bg-[#FFFBF4] p-3 text-[#14231C] shadow-md sm:p-4"
          >
            <div className="grid gap-3 md:grid-cols-12 md:items-center">
              <div className="md:col-span-4 rounded-xl border border-amber-200/80 bg-amber-50/60 px-3.5 py-2.5">
                <label className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-orange-700">
                  <MapPin className="h-3.5 w-3.5" />
                  Destination
                </label>
                <select
                  value={region}
                  onChange={(e) => setRegion(e.target.value as RegionKey)}
                  className="mt-1 w-full cursor-pointer bg-transparent text-sm font-semibold text-[#14231C] focus:outline-none"
                >
                  {REGIONS.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-3 rounded-xl border border-amber-200/80 bg-amber-50/60 px-3.5 py-2.5">
                <label className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-orange-700">
                  <Compass className="h-3.5 w-3.5" />
                  Style
                </label>
                <select
                  value={style}
                  onChange={(e) => setStyle(e.target.value as HeroStyleOption)}
                  className="mt-1 w-full cursor-pointer bg-transparent text-sm font-semibold text-[#14231C] focus:outline-none"
                >
                  {STYLES.map((s) => (
                    <option key={s} value={s}>
                      {s === 'All' ? 'All Travel Styles' : s}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-3 rounded-xl border border-amber-200/80 bg-amber-50/60 px-3.5 py-2.5">
                <label className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-orange-700">
                  <Calendar className="h-3.5 w-3.5" />
                  Season
                </label>
                <select
                  value={season}
                  onChange={(e) => setSeason(e.target.value)}
                  className="mt-1 w-full cursor-pointer bg-transparent text-sm font-semibold text-[#14231C] focus:outline-none"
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
        </div>
      </div>
    </>
  );
}
