import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Mountain,
  Phone,
  Star,
} from 'lucide-react';
import { COMPANY_INFO, TRAVEL_PACKAGES } from '@/data/travelData';

interface DestinationPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return TRAVEL_PACKAGES.map((pkg) => ({ id: pkg.id }));
}

export async function generateMetadata({ params }: DestinationPageProps): Promise<Metadata> {
  const { id } = await params;
  const pkg = TRAVEL_PACKAGES.find((p) => p.id === id);
  if (!pkg) return { title: 'Destination Not Found' };

  return {
    title: `${pkg.title} (${pkg.duration})`,
    description: pkg.description,
  };
}

export default async function DestinationPage({ params }: DestinationPageProps) {
  const { id } = await params;
  const pkg = TRAVEL_PACKAGES.find((p) => p.id === id);

  if (!pkg) {
    notFound();
  }

  const whatsappText = encodeURIComponent(
    `Hi Destination Packers! I'm interested in the "${pkg.title}" (${pkg.duration}) package. Please share availability and custom itinerary details.`
  );

  return (
    <main className="min-h-screen bg-[#FFFBF4] text-[#14231C]">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-amber-200/70 bg-[#FFFBF4]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-white px-4 py-2 text-xs font-bold text-[#14231C] transition hover:bg-amber-50"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-orange-600" />
            Back to All Escapes
          </Link>

          <Link href="/" className="flex items-center gap-2.5">
            <img src="/images/logo.png" alt="Destination Packers" className="h-9 w-9 object-contain" />
            <span className="font-serif text-lg font-bold text-[#14231C] sm:text-xl">
              Destination <span className="text-orange-600">Packers</span>
            </span>
          </Link>

          <a
            href={`tel:${COMPANY_INFO.phoneRaw}`}
            className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-4 py-2 text-xs font-bold text-white shadow sm:inline-flex"
          >
            <Phone className="h-3.5 w-3.5" />
            {COMPANY_INFO.phoneDisplay}
          </a>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="relative h-[46vh] min-h-[340px] w-full overflow-hidden bg-[#102019]">
        <img
          src={pkg.heroImage}
          alt={pkg.title}
          className="h-full w-full object-cover opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D1A13] via-[#0D1A13]/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-6xl px-4 pb-8 sm:px-6">
          <span className="inline-block rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
            {pkg.region} · {pkg.badge}
          </span>
          <h1 className="mt-3 font-serif text-3xl font-bold text-white sm:text-5xl">
            {pkg.title}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-amber-100/90 sm:text-base">{pkg.subtitle}</p>
        </div>
      </section>

      {/* Details Content */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {/* Meta Pills */}
            <div className="flex flex-wrap gap-2.5 text-xs font-semibold">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3.5 py-1.5 text-amber-900">
                <MapPin className="h-3.5 w-3.5 text-orange-600" />
                {pkg.location}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3.5 py-1.5 text-amber-900">
                <Mountain className="h-3.5 w-3.5 text-orange-600" />
                {pkg.altitude}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3.5 py-1.5 text-amber-900">
                <Clock className="h-3.5 w-3.5 text-orange-600" />
                {pkg.duration}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3.5 py-1.5 text-amber-900">
                <Calendar className="h-3.5 w-3.5 text-orange-600" />
                Best: {pkg.bestSeason}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-orange-100 px-3.5 py-1.5 text-orange-900">
                <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                {pkg.rating} ({pkg.reviews} reviews)
              </span>
            </div>

            <p className="mt-6 text-base leading-relaxed text-[#2A3F34]">{pkg.description}</p>

            {/* Highlights */}
            <div className="mt-8 rounded-3xl border border-amber-200 bg-white p-6">
              <h2 className="font-serif text-2xl font-bold text-[#14231C]">
                Route &amp; Experience Highlights
              </h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {pkg.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm text-[#2A3F34]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Photo Gallery */}
            <div className="mt-8">
              <h2 className="font-serif text-2xl font-bold text-[#14231C]">
                Real Photos from {pkg.location}
              </h2>
              <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
                {pkg.gallery.map((img) => (
                  <div
                    key={img}
                    className="aspect-[4/3] overflow-hidden rounded-2xl border border-amber-200 bg-stone-200"
                  >
                    <img src={img} alt={pkg.title} className="h-full w-full object-cover" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sticky Booking Card */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 rounded-3xl border border-amber-300/80 bg-white p-6 shadow-lg">
              <p className="text-xs font-bold uppercase tracking-wider text-orange-700">
                All-Inclusive Direct Tariff
              </p>
              <p className="mt-1 text-3xl font-extrabold text-[#14231C]">
                {pkg.price}{' '}
                <span className="text-sm font-normal text-[#556B5E]">/ {pkg.priceUnit}</span>
              </p>

              <div className="mt-5 border-t border-amber-100 pt-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#14231C]">
                  Included in Package
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {pkg.inclusions.map((inc) => (
                    <span
                      key={inc}
                      className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900"
                    >
                      {inc}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <a
                  href={`https://wa.me/${COMPANY_INFO.phoneRaw}?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition hover:from-amber-600 hover:to-orange-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  Enquire on WhatsApp
                </a>
                <a
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-amber-300 bg-amber-50 py-3 text-sm font-bold text-[#14231C] transition hover:bg-amber-100"
                >
                  <Phone className="h-4 w-4 text-orange-600" />
                  Call {COMPANY_INFO.phoneDisplay}
                </a>
              </div>

              <p className="mt-4 text-center text-xs text-[#556B5E]">
                Coordinated directly from our Siliguri &amp; Chopra basecamps.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
