import { FaStar, FaRegStar, FaGoogle, FaFacebook } from "react-icons/fa6";
import type { Review } from "@/config/site";
import { site } from "@/config/site";

export function Stars({ rating, className = "" }: { rating: number; className?: string }) {
  return (
    <span className={`flex gap-0.5 text-star ${className}`} aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (i <= Math.round(rating) ? <FaStar key={i} /> : <FaRegStar key={i} />))}
    </span>
  );
}

export function ReviewCard({ review }: { review: Review }) {
  const SourceIcon = review.source === "Google" ? FaGoogle : FaFacebook;
  return (
    <figure className="flex h-full flex-col rounded-2xl border border-line bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <Stars rating={review.rating} className="text-sm" />
        <span className="flex items-center gap-1.5 text-xs text-muted">
          <SourceIcon /> {review.source}
        </span>
      </div>
      <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-ink/90">“{review.text}”</blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-soft text-sm font-bold text-brand">
          {review.name.charAt(0)}
        </span>
        <span>
          <span className="block text-sm font-semibold">{review.name}</span>
          <span className="block text-xs text-muted">{review.date}</span>
        </span>
      </figcaption>
    </figure>
  );
}

export function averageRating() {
  const r = site.reviews;
  return r.reduce((sum, x) => sum + x.rating, 0) / r.length;
}

export function SampleBadge() {
  if (!site.isDemo) return null;
  return (
    <span className="inline-flex rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700 ring-1 ring-amber-200">
      Sample reviews for demo purposes
    </span>
  );
}
