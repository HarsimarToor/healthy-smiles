import Link from "next/link";
import { FaFacebook, FaInstagram, FaFacebookMessenger, FaLocationDot, FaPhone, FaEnvelope } from "react-icons/fa6";
import { nav, site } from "@/config/site";
import { AgencyCredit } from "./Sections";

export default function Footer() {
  return (
    <footer className="mt-24 bg-ink text-white/80">
      <div className="container-page grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="text-lg font-bold text-white">{site.fullName}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed">{site.tagline}</p>
          <div className="mt-5 flex gap-3">
            {[
              { href: site.contact.facebook, icon: FaFacebook, label: "Facebook" },
              { href: site.contact.instagram, icon: FaInstagram, label: "Instagram" },
              { href: site.contact.messenger, icon: FaFacebookMessenger, label: "Messenger" },
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-brand"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Explore</p>
          <ul className="mt-4 space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/book" className="hover:text-white">
                Book an appointment
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Visit us</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-2">
              <FaLocationDot className="mt-0.5 shrink-0" /> {site.contact.address}
            </li>
            <li className="flex gap-2">
              <FaPhone className="mt-0.5 shrink-0" />
              <a href={site.contact.phoneHref} className="hover:text-white">{site.contact.phone}</a>
            </li>
            <li className="flex gap-2">
              <FaEnvelope className="mt-0.5 shrink-0" />
              <a href={`mailto:${site.contact.email}`} className="hover:text-white">{site.contact.email}</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-white/50 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {site.fullName}. All rights reserved.</p>
          {site.isDemo && (
            <p className="flex flex-wrap items-center gap-1.5">
              Demo website by <AgencyCredit tone="light" className="h-3.5" /> · Fictional clinic for portfolio purposes.
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}
