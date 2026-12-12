"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { FaTooth, FaBars, FaXmark, FaPhone } from "react-icons/fa6";
import { nav, site } from "@/config/site";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-white/90 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-white">
            <FaTooth className="h-4 w-4" />
          </span>
          <span className="leading-tight">
            <span className="block text-base font-bold">{site.name}</span>
            <span className="block text-[11px] font-medium text-muted">Dental Clinic</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition hover:text-brand ${
                  active ? "text-brand" : "text-ink/80"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a href={site.contact.phoneHref} className="flex items-center gap-2 text-sm font-medium text-ink/80 hover:text-brand">
            <FaPhone className="h-3.5 w-3.5" /> {site.contact.phone}
          </a>
          <Link href="/book" className="btn-primary">
            Book now
          </Link>
        </div>

        <button
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-line md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <FaXmark /> : <FaBars />}
        </button>
      </div>

      {open && (
        <div className="border-t border-line bg-white md:hidden">
          <nav className="container-page flex flex-col py-3">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-2 py-3 text-base font-medium ${
                  pathname === item.href ? "text-brand" : "text-ink"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/book" onClick={() => setOpen(false)} className="btn-primary mt-3">
              Book an appointment
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
