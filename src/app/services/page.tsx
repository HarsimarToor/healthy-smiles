import type { Metadata } from "next";
import Link from "next/link";
import { FaClock, FaHandHoldingMedical } from "react-icons/fa6";
import { BookingCTA, PageHeader } from "@/components/Sections";
import { site, peso } from "@/config/site";

export const metadata: Metadata = {
  title: "Services & Prices",
  description: "Dental cleaning, fillings, braces, whitening and more in Davao City, with clear starting prices.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services & prices"
        title="Everything your smile needs, under one roof"
        intro="Prices below are starting rates. We confirm the exact cost after your check-up, before any treatment begins."
      />

      <section className="container-page mt-16">
        <div className="grid gap-5 md:grid-cols-2">
          {site.services.map((s) => (
            <div key={s.name} className="flex flex-col justify-between gap-6 rounded-2xl border border-line bg-white p-7 sm:flex-row sm:items-center">
              <div>
                <p className="text-lg font-semibold">{s.name}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.description}</p>
                <p className="mt-3 flex items-center gap-1.5 text-xs text-muted">
                  <FaClock /> {s.duration}
                </p>
              </div>
              <div className="shrink-0 sm:text-right">
                <p className="text-xs text-muted">Starts at</p>
                <p className="text-2xl font-bold text-brand">{peso(s.startsAt)}</p>
                <Link href={`/book?service=${encodeURIComponent(s.name)}`} className="mt-2 inline-block text-sm font-semibold text-ink underline-offset-4 hover:text-brand hover:underline">
                  Book this
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page mt-16">
        <div className="flex flex-col gap-4 rounded-2xl bg-brand-soft p-7 sm:flex-row sm:items-center">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-brand">
            <FaHandHoldingMedical className="h-5 w-5" />
          </span>
          <div>
            <p className="font-semibold">HMO partners</p>
            <p className="mt-1 text-sm text-muted">
              We accept {site.hmos.join(", ")}. Bring your HMO card and a valid ID. Coverage depends on your plan.
            </p>
          </div>
        </div>
      </section>

      <section className="container-page mt-20">
        <h2 className="text-2xl font-bold">Frequently asked questions</h2>
        <div className="mt-6 divide-y divide-line rounded-2xl border border-line">
          {site.faqs.map((f) => (
            <details key={f.q} className="group p-6">
              <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">
                {f.q}
                <span className="text-brand transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <BookingCTA />
    </>
  );
}
