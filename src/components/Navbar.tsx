'use client';

import { useState } from 'react';
import { Menu, Phone, X, Compass } from 'lucide-react';
import { COMPANY_INFO } from '../data/travelData';

interface NavbarProps {
  onPlanTripClick: () => void;
}

const NAV_LINKS = [
  { label: 'Experiences', href: '#experiences' },
  { label: 'Destinations', href: '#destinations' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Our Office', href: '#offices' },
  { label: 'Reviews', href: '#stories' },
];

export function Navbar({ onPlanTripClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-amber-200/70 bg-[#FFFBF4]/92 backdrop-blur-md">
      <div className="relative mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo (left) & Name (centered on mobile, beside logo on desktop) */}
        <a
          href="#"
          className="group flex items-center gap-2.5 sm:gap-3"
        >
          <img
            src="/images/logo.png"
            alt="Destination Packers Logo"
            className="h-10 w-10 object-contain transition-transform group-hover:scale-105 sm:h-12 sm:w-12"
          />
          <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 text-center leading-tight lg:pointer-events-auto lg:static lg:translate-x-0 lg:text-left">
            <span className="whitespace-nowrap font-serif text-lg font-bold tracking-tight text-[#14231C] sm:text-2xl">
              Destination <span className="text-orange-600">Packers</span>
            </span>
            <p className="hidden text-[10px] font-semibold uppercase tracking-[0.18em] text-amber-800/80 lg:block">
              Eastern Himalayas &amp; Beyond
            </p>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#2A3F34] transition-colors hover:text-orange-600"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${COMPANY_INFO.phoneRaw}`}
            className="inline-flex items-center gap-2 rounded-full border border-amber-300/80 bg-amber-50/80 px-3.5 py-2 text-xs font-semibold text-[#14231C] transition-colors hover:border-orange-400 hover:bg-amber-100"
          >
            <Phone className="h-3.5 w-3.5 text-orange-600" />
            {COMPANY_INFO.phoneDisplay}
          </a>
          <button
            onClick={onPlanTripClick}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-md shadow-orange-500/25 transition-all hover:from-amber-600 hover:to-orange-700 hover:shadow-lg hover:shadow-orange-500/35 active:scale-95"
          >
            <Compass className="h-3.5 w-3.5" />
            Plan My Trip
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="inline-flex items-center justify-center rounded-lg border border-amber-200 bg-amber-50 p-2 text-[#14231C] lg:hidden"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-amber-200/70 bg-[#FFFBF4] px-4 py-4 lg:hidden animate-fade-in">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#14231C] hover:bg-amber-100/70"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-amber-200/60 pt-3">
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="flex items-center justify-center gap-2 rounded-full border border-amber-300 bg-amber-50 py-2.5 text-sm font-semibold text-[#14231C]"
              >
                <Phone className="h-4 w-4 text-orange-600" />
                Call {COMPANY_INFO.phoneDisplay}
              </a>
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onPlanTripClick();
                }}
                className="rounded-full bg-gradient-to-r from-amber-500 to-orange-600 py-2.5 text-sm font-bold text-white shadow-md"
              >
                Plan My Trip
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
