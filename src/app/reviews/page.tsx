import type { Metadata } from "next";
import { FaGoogle, FaPenToSquare } from "react-icons/fa6";
import { BookingCTA, PageHeader } from "@/components/Sections";
import { ReviewCard, Stars, averageRating, SampleBadge } from "@/components/Reviews";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Patient Reviews",
  description: "Read what patients say about Healthy Smiles Dental Clinic in Davao City.",
};

export default function ReviewsPage() {
  const avg = averageRating();
  const counts = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: site.reviews.filter((r) => r.rating === star).length,
  }));

  return (
    <>
      <PageHeader eyebrow="Reviews" title="Real stories from our patients" />

      <section className="container-page mt-16 grid gap-10 lg:grid-cols-[320px_1fr]">
        <aside className="h-fit rounded-3xl border border-line bg-white p-7 lg:sticky lg:top-24">
          <p className="text-5xl font-bold">{avg.toFixed(1)}</p>
          <Stars rating={avg} className="mt-2" />
          <p className="mt-2 text-sm text-muted">Based on {site.reviews.length} reviews</p>
          <div className="mt-6 space-y-2">
            {counts.map(({ star, count }) => (
              <div key={star} className="flex items-center gap-3 text-xs">
                <span className="w-3 font-medium">{star}</span>
                <span className="h-2 flex-1 overflow-hidden rounded-full bg-surface">
                  <span className="block h-full rounded-full bg-star" style={{ width: `${(count / site.reviews.length) * 100}%` }} />
                </span>
                <span className="w-4 text-right text-muted">{count}</span>
              </div>
            ))}
          </div>
          <div className="mt-7 space-y-3">
            <a href={site.contact.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="btn-outline w-full">
              <FaGoogle /> Read all on Google
            </a>
            <a href={site.contact.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary w-full">
              <FaPenToSquare /> Leave a review
            </a>
          </div>
          <div className="mt-5">
            <SampleBadge />
          </div>
        </aside>

        <div className="grid gap-5 sm:grid-cols-2">
          {site.reviews.map((r) => (
            <ReviewCard key={r.name} review={r} />
          ))}
        </div>
      </section>

      <BookingCTA />
    </>
  );
}
