import Link from "next/link";
import {
  FaCalendarCheck,
  FaShieldHeart,
  FaClock,
  FaLocationDot,
  FaArrowRight,
  FaUserDoctor,
  FaHandHoldingMedical,
} from "react-icons/fa6";
import Photo from "@/components/Photo";
import { BookingCTA, SectionTitle } from "@/components/Sections";
import { ReviewCard, Stars, averageRating, SampleBadge } from "@/components/Reviews";
import { site, peso } from "@/config/site";

export default function HomePage() {
  const featured = site.services.slice(0, 4);
  const avg = averageRating();

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 -z-10 h-[520px] bg-gradient-to-b from-brand-soft/70 to-white" />
        <div className="container-page grid items-center gap-12 py-14 md:grid-cols-2 md:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-muted shadow-sm ring-1 ring-line">
              <Stars rating={avg} className="text-xs" /> {avg.toFixed(1)} average patient rating
            </span>
            <h1 className="mt-6 text-4xl leading-[1.1] font-bold tracking-tight sm:text-6xl">
              Your smile, in <span className="text-brand">gentle hands.</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">{site.tagline}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/book" className="btn-primary">
                <FaCalendarCheck /> Book an appointment
              </Link>
              <Link href="/services" className="btn-outline">
                View services & prices
              </Link>
            </div>
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-6">
              {site.stats.map((s) => (
                <div key={s.label}>
                  <dt className="text-2xl font-bold">{s.value}</dt>
                  <dd className="mt-1 text-xs text-muted">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative">
            <Photo
              src={site.images.hero}
              alt="Bright, modern treatment room at Healthy Smiles"
              label="Clinic interior photo"
              className="aspect-[4/5] rounded-[2rem] shadow-xl shadow-brand/10"
              priority
            />
            <div className="absolute -bottom-6 -left-4 hidden rounded-2xl bg-white p-4 shadow-lg ring-1 ring-line sm:block">
              <p className="flex items-center gap-2 text-sm font-semibold">
                <FaClock className="text-brand" /> Open today
              </p>
              <p className="mt-1 text-xs text-muted">{site.hours[0].time}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="container-page mt-10">
        <div className="grid gap-5 sm:grid-cols-3">
          {[
            { icon: FaShieldHeart, title: "Strict sterilization", text: "Autoclave-sterilized tools and single-use items for every patient." },
            { icon: FaUserDoctor, title: "Licensed dentists", text: "A team of DMDs with specialists in braces and kids' dentistry." },
            { icon: FaHandHoldingMedical, title: "HMO accepted", text: `We accept ${site.hmos.slice(0, 3).join(", ")} and more.` },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-2xl border border-line bg-white p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
                <Icon className="h-5 w-5" />
              </span>
              <p className="mt-4 font-semibold">{title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured services */}
      <section className="container-page mt-24">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionTitle eyebrow="Services" title="Care for every smile" intro="Clear prices, no surprise charges. Final cost depends on your check-up." />
          <Link href="/services" className="flex items-center gap-2 text-sm font-semibold text-brand hover:gap-3 transition-all">
            All services <FaArrowRight />
          </Link>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((s) => (
            <div key={s.name} className="group rounded-2xl border border-line bg-white p-6 transition hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg hover:shadow-brand/5">
              <p className="font-semibold">{s.name}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.description}</p>
              <p className="mt-5 text-sm">
                <span className="text-muted">Starts at </span>
                <span className="font-bold text-brand">{peso(s.startsAt)}</span>
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section className="mt-24 bg-surface py-20">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <SectionTitle eyebrow="Reviews" title="What our patients say" />
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Stars rating={avg} />
                <span className="text-sm font-semibold">{avg.toFixed(1)} out of 5</span>
                <SampleBadge />
              </div>
            </div>
            <Link href="/reviews" className="flex items-center gap-2 text-sm font-semibold text-brand hover:gap-3 transition-all">
              Read all reviews <FaArrowRight />
            </Link>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {site.reviews.slice(0, 3).map((r) => (
              <ReviewCard key={r.name} review={r} />
            ))}
          </div>
        </div>
      </section>

      {/* Visit */}
      <section className="container-page mt-24 grid gap-10 md:grid-cols-2">
        <div>
          <SectionTitle eyebrow="Visit us" title="Easy to find in Bajada" />
          <ul className="mt-8 space-y-5 text-sm">
            <li className="flex gap-3">
              <FaLocationDot className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <span>
                <span className="block font-semibold">{site.contact.address}</span>
                <span className="text-muted">{site.contact.landmark}</span>
              </span>
            </li>
            <li className="flex gap-3">
              <FaClock className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <span className="space-y-1">
                {site.hours.map((h) => (
                  <span key={h.days} className="flex gap-4">
                    <span className="w-32 font-semibold">{h.days}</span>
                    <span className="text-muted">{h.time}</span>
                  </span>
                ))}
              </span>
            </li>
          </ul>
        </div>
        <iframe
          title="Map to Healthy Smiles"
          src={site.contact.mapEmbed}
          className="h-80 w-full rounded-2xl border border-line"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>

      <BookingCTA />
    </>
  );
}
