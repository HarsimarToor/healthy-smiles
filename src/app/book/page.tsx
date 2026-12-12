import type { Metadata } from "next";
import { FaFacebookMessenger, FaPhone, FaClock } from "react-icons/fa6";
import BookingForm from "@/components/BookingForm";
import { PageHeader } from "@/components/Sections";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description: "Request a dental appointment at Healthy Smiles in Davao City. We confirm by text, call or Messenger.",
};

type Props = {
  searchParams: Promise<{ service?: string; dentist?: string }>;
};

export default async function BookPage({ searchParams }: Props) {
  const { service, dentist } = await searchParams;

  return (
    <>
      <PageHeader
        eyebrow="Book an appointment"
        title="Pick a time that works for you"
        intro="Send your request and we will confirm your schedule by text, call or Messenger, usually within the hour during clinic hours."
      />

      <section className="container-page mt-16 grid gap-10 lg:grid-cols-[1fr_340px]">
        <div className="rounded-3xl border border-line bg-white p-6 sm:p-10">
          <BookingForm defaultService={service} defaultDentist={dentist} />
        </div>

        <aside className="space-y-5">
          <a
            href={site.contact.messenger}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 rounded-2xl bg-[#0866ff] p-6 text-white transition hover:brightness-110"
          >
            <FaFacebookMessenger className="h-8 w-8 shrink-0" />
            <span>
              <span className="block font-semibold">Prefer to chat?</span>
              <span className="block text-sm text-white/85">Message us on Messenger</span>
            </span>
          </a>
          <a href={site.contact.phoneHref} className="flex items-center gap-4 rounded-2xl border border-line bg-white p-6 transition hover:border-brand">
            <FaPhone className="h-6 w-6 shrink-0 text-brand" />
            <span>
              <span className="block font-semibold">Call the clinic</span>
              <span className="block text-sm text-muted">{site.contact.phone}</span>
            </span>
          </a>
          <div className="rounded-2xl border border-line bg-white p-6">
            <p className="flex items-center gap-2 font-semibold">
              <FaClock className="text-brand" /> Clinic hours
            </p>
            <ul className="mt-3 space-y-1.5 text-sm">
              {site.hours.map((h) => (
                <li key={h.days} className="flex justify-between gap-4">
                  <span className="text-muted">{h.days}</span>
                  <span className="font-medium">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </section>
    </>
  );
}
