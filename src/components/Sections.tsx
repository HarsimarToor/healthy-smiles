import Link from "next/link";
import { FaFacebookMessenger, FaCalendarCheck } from "react-icons/fa6";
import { site } from "@/config/site";

export function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <section className="border-b border-line bg-surface">
      <div className="container-page py-14 sm:py-20">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{intro}</p>}
      </div>
    </section>
  );
}

export function SectionTitle({ eyebrow, title, intro, center }: { eyebrow: string; title: string; intro?: string; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {intro && <p className="mt-4 leading-relaxed text-muted">{intro}</p>}
    </div>
  );
}

export function BookingCTA() {
  return (
    <section className="container-page mt-24">
      <div className="relative overflow-hidden rounded-3xl bg-brand px-6 py-14 text-center text-white sm:px-12">
        <div className="absolute -top-16 -left-16 h-56 w-56 rounded-full bg-white/10" />
        <div className="absolute -right-10 -bottom-20 h-64 w-64 rounded-full bg-white/10" />
        <div className="relative">
          <h2 className="text-2xl font-bold sm:text-4xl">Ready for a healthier smile?</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/85">
            Book online in under a minute, or message us on Messenger. We usually reply within the hour.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/book" className="btn bg-white text-brand-dark hover:bg-brand-soft">
              <FaCalendarCheck /> Book an appointment
            </Link>
            <a href={site.contact.messenger} target="_blank" rel="noopener noreferrer" className="btn border border-white/40 text-white hover:bg-white/10">
              <FaFacebookMessenger /> Message us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Simmerly Web logo, used for the "built by" credit.
 * tone="light" is the cream logo for dark backgrounds, tone="dark" the ink logo for light ones.
 * Links to the agency site once site.agency.url is set.
 */
export function AgencyCredit({ tone, className = "h-4" }: { tone: "light" | "dark"; className?: string }) {
  const logo = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={tone === "light" ? "/brand/simmerly-web-light.webp" : "/brand/simmerly-web-dark.webp"}
      alt={site.agency.name}
      width={335}
      height={64}
      className={`inline-block w-auto align-middle ${className}`}
    />
  );
  if (!site.agency.url) return logo;
  return (
    <a href={site.agency.url} target="_blank" rel="noopener" className="inline-flex align-middle">
      {logo}
    </a>
  );
}

export function DemoRibbon() {
  if (!site.isDemo) return null;
  return (
    <div className="bg-ink py-2 text-center text-xs text-white/80">
      This is a demo website for a fictional clinic, built by <AgencyCredit tone="light" className="ml-0.5 h-3.5" />
    </div>
  );
}
