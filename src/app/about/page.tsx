import type { Metadata } from "next";
import { FaShieldHeart, FaMicroscope, FaHeart } from "react-icons/fa6";
import Photo from "@/components/Photo";
import { BookingCTA, PageHeader, SectionTitle } from "@/components/Sections";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "The story, equipment and safety standards behind Healthy Smiles Dental Clinic in Davao City.",
};

const galleryLabels = ["Treatment room", "Digital X-ray", "Sterilized instruments", "Waiting lounge"];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="A neighborhood clinic with modern standards"
        intro="Healthy Smiles started with one chair and one promise: dental care that never feels rushed or scary."
      />

      <section className="container-page mt-16 grid items-center gap-12 md:grid-cols-2">
        <Photo src={site.images.about} alt="The Healthy Smiles team at the clinic" label="Team or reception photo" className="aspect-[5/4] rounded-3xl" />
        <div>
          <SectionTitle eyebrow="Our story" title="Built for nervous patients, loved by families" />
          <div className="mt-5 space-y-4 leading-relaxed text-muted">
            <p>
              Dr. Maria Santos opened Healthy Smiles in Bajada after years of seeing patients put off check-ups because they were afraid of the pain or the cost.
            </p>
            <p>
              Today our dentists, dental assistants and front-desk team care for thousands of Davaoeño families, from a toddler's first visit to braces, implants and dentures, with clear prices explained before every treatment.
            </p>
          </div>
        </div>
      </section>

      <section className="container-page mt-24">
        <SectionTitle eyebrow="Our standards" title="Safety and comfort, every visit" center />
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {[
            { icon: FaShieldHeart, title: "Hospital-grade sterilization", text: "Every instrument goes through an autoclave cycle. Gloves, masks, bibs and needles are single-use." },
            { icon: FaMicroscope, title: "Modern equipment", text: "Digital X-rays with lower radiation, intraoral cameras and rotary root canal tools." },
            { icon: FaHeart, title: "Comfort first", text: "Numbing gel before injections, breaks whenever you need them, and a calm, cool clinic." },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-2xl border border-line bg-white p-7 text-center">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand-soft text-brand">
                <Icon className="h-5 w-5" />
              </span>
              <p className="mt-4 font-semibold">{title}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page mt-24">
        <SectionTitle eyebrow="Inside the clinic" title="Take a look around" />
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {site.images.gallery.map((src, i) => (
            <Photo
              key={i}
              src={src}
              alt={galleryLabels[i] ?? "Clinic photo"}
              label={galleryLabels[i]}
              className="aspect-square rounded-2xl"
            />
          ))}
        </div>
      </section>

      <BookingCTA />
    </>
  );
}
