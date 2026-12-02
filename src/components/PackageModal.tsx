'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Mountain,
  Phone,
  Star,
  X,
} from 'lucide-react';
import { COMPANY_INFO, TravelPackage } from '../data/travelData';

interface PackageModalProps {
  pkg: TravelPackage | null;
  onClose: () => void;
}

export function PackageModal({ pkg, onClose }: PackageModalProps) {
  const [activePhoto, setActivePhoto] = useState(0);

  useEffect(() => {
    setActivePhoto(0);
  }, [pkg]);

  useEffect(() => {
    if (!pkg) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [pkg, onClose]);

  if (!pkg) return null;

  const whatsappText = encodeURIComponent(
    `Hi Destination Packers! I'm interested in the "${pkg.title}" (${pkg.duration}) package. Please share availability and custom itinerary details.`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-6 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-amber-200 bg-[#FFFBF4] text-[#14231C] shadow-2xl animate-modal-pop"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md transition hover:bg-orange-600"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Top Photo Showcase */}
        <div className="relative h-64 w-full bg-stone-900 sm:h-80">
          <img
            src={pkg.gallery[activePhoto] || pkg.heroImage}
            alt={pkg.title}
            className="h-full w-full object-cover transition-all duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
          <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-3 text-white">
            <div>
              <span className="inline-block rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                {pkg.region} · {pkg.badge}
              </span>
              <h2 className="mt-2 font-serif text-2xl font-bold sm:text-4xl">{pkg.title}</h2>
            </div>
            <div className="rounded-xl bg-black/55 px-3.5 py-2 backdrop-blur-md">
              <p className="text-[11px] uppercase tracking-wider text-amber-300">Direct Tariff</p>
              <p className="text-xl font-bold text-white">
                {pkg.price} <span className="text-xs font-normal text-stone-300">/ {pkg.priceUnit}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Thumbnail Strip */}
        {pkg.gallery.length > 1 && (
          <div className="flex gap-2 overflow-x-auto border-b border-amber-200/70 bg-amber-50/60 px-5 py-3">
            {pkg.gallery.map((img, idx) => (
              <button
                key={img}
                onClick={() => setActivePhoto(idx)}
                className={`relative h-14 w-20 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 transition ${
                  activePhoto === idx
                    ? 'border-orange-600 ring-2 ring-amber-400/50 scale-105'
                    : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <img src={img} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}

        {/* Modal Body */}
        <div className="p-5 sm:p-7">
          {/* Quick Meta Pills */}
          <div className="flex flex-wrap gap-2.5 text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1.5 text-amber-900">
              <MapPin className="h-3.5 w-3.5 text-orange-600" />
              {pkg.location}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1.5 text-amber-900">
              <Mountain className="h-3.5 w-3.5 text-orange-600" />
              {pkg.altitude}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1.5 text-amber-900">
              <Clock className="h-3.5 w-3.5 text-orange-600" />
              {pkg.duration}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1.5 text-amber-900">
              <Calendar className="h-3.5 w-3.5 text-orange-600" />
              Best: {pkg.bestSeason}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-orange-100 px-3 py-1.5 text-orange-900">
              <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
              {pkg.rating} ({pkg.reviews} reviews)
            </span>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-[#2A3F34] sm:text-base">
            {pkg.description}
          </p>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {/* Highlights */}
            <div className="rounded-2xl border border-amber-200/80 bg-white p-4">
              <h3 className="font-serif text-xl font-bold text-[#14231C]">
                Route &amp; Experience Highlights
              </h3>
              <ul className="mt-3 space-y-2.5">
                {pkg.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#2A3F34]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Inclusions */}
            <div className="rounded-2xl border border-amber-200/80 bg-amber-50/50 p-4">
              <h3 className="font-serif text-xl font-bold text-[#14231C]">
                What’s Included
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {pkg.inclusions.map((inc) => (
                  <span
                    key={inc}
                    className="rounded-lg border border-amber-300/70 bg-white px-3 py-1.5 text-xs font-semibold text-[#14231C]"
                  >
                    {inc}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-xs leading-relaxed text-amber-900/80">
                All trips are 100% customizable from Bagdogra (IXB), NJP Railway Station, or
                Siliguri with our private 4x4 fleet.
              </p>
            </div>
          </div>

          {/* Action Footer */}
          <div className="mt-7 flex flex-col gap-3 border-t border-amber-200/70 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-orange-700">
                Direct Local Desk · No Middleman Fees
              </p>
              <p className="text-sm text-[#2A3F34]">
                Speak with {COMPANY_INFO.owner} &amp; team for instant dates.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href={`/destinations/${pkg.id}`}
                className="inline-flex items-center justify-center rounded-full border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-bold text-[#14231C] transition hover:bg-amber-100"
              >
                Open Full Page
              </Link>
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-amber-300 bg-white px-5 py-3 text-sm font-bold text-[#14231C] transition hover:bg-amber-50"
              >
                <Phone className="h-4 w-4 text-orange-600" />
                Call {COMPANY_INFO.phoneDisplay}
              </a>
              <a
                href={`https://wa.me/${COMPANY_INFO.phoneRaw}?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition hover:from-amber-600 hover:to-orange-700"
              >
                <MessageCircle className="h-4 w-4" />
                Enquire on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
