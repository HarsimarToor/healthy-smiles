import Image from "next/image";
import { FaTooth } from "react-icons/fa6";

type Props = {
  src: string;
  alt: string;
  label?: string; // shown on the placeholder until a real photo is added
  className?: string;
  priority?: boolean;
};

/**
 * Shows a photo if `src` is set, otherwise a clean branded placeholder.
 * Add photos to /public/images and set their paths in src/config/site.ts.
 */
export default function Photo({ src, alt, label, className = "", priority }: Props) {
  if (src) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-brand-soft via-white to-surface ${className}`}
    >
      <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-brand/10" />
      <div className="absolute -bottom-12 -left-8 h-32 w-32 rounded-full bg-brand/10" />
      <div className="relative flex flex-col items-center gap-2 text-brand/70">
        <FaTooth className="h-10 w-10" />
        {label && <span className="text-xs font-medium tracking-wide text-muted">{label}</span>}
      </div>
    </div>
  );
}
