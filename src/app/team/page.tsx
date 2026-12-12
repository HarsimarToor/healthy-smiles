import type { Metadata } from "next";
import Link from "next/link";
import { FaCalendarDays, FaAward } from "react-icons/fa6";
import Photo from "@/components/Photo";
import { BookingCTA, PageHeader } from "@/components/Sections";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Our Team",
  description: "Meet the licensed dentists at Healthy Smiles Dental Clinic in Davao City.",
};

export default function TeamPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our team"
        title="Friendly dentists who take their time with you"
        intro="Every dentist at Healthy Smiles is a licensed Doctor of Dental Medicine (DMD), with specialists for braces and children."
      />

      <section className="container-page mt-16 grid gap-8 md:grid-cols-3">
        {site.dentists.map((d) => (
          <article key={d.name} className="overflow-hidden rounded-3xl border border-line bg-white">
            <Photo src={d.photo} alt={`Portrait of ${d.name}`} label="Dentist photo" className="aspect-[4/4.2]" />
            <div className="p-6">
              <p className="text-lg font-bold">
                {d.name}, <span className="font-medium text-muted">{d.title}</span>
              </p>
              <p className="mt-1 text-sm font-semibold text-brand">{d.specialty}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{d.bio}</p>
              <div className="mt-5 flex flex-wrap gap-2 text-xs">
                <span className="flex items-center gap-1.5 rounded-full bg-surface px-3 py-1.5 text-ink/80">
                  <FaAward className="text-brand" /> {d.years} years of practice
                </span>
                <span className="flex items-center gap-1.5 rounded-full bg-surface px-3 py-1.5 text-ink/80">
                  <FaCalendarDays className="text-brand" /> {d.schedule}
                </span>
              </div>
              <Link href={`/book?dentist=${encodeURIComponent(d.name)}`} className="btn-outline mt-6 w-full">
                Book with {d.name.split(" ").slice(0, 2).join(" ")}
              </Link>
            </div>
          </article>
        ))}
      </section>

      <BookingCTA />
    </>
  );
}
