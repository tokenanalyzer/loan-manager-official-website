import { TESTIMONIALS, type Testimonial } from "@/content/company";
import { Card } from "./Card";

/**
 * TESTIMONIAL PANEL
 *
 * Renders nothing while `TESTIMONIALS` is empty — built ahead of the first
 * real customer quote so it can be switched on with a content change only,
 * no layout work. Works with a single testimonial as well as several;
 * supports one optional vertical mobile-shot video per entry.
 */
function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <Card className="h-full p-8">
      {testimonial.videoSrc && (
        <video
          src={testimonial.videoSrc}
          controls
          playsInline
          className="mb-6 aspect-[9/16] w-full max-w-[220px] rounded-lg bg-navy-900 object-cover"
        />
      )}
      <p className="text-body-lg text-slate-700">&ldquo;{testimonial.quote}&rdquo;</p>
      <p className="mt-5 text-caption font-semibold text-ink">{testimonial.name}</p>
      <p className="text-caption text-slate-500">{testimonial.detail}</p>
    </Card>
  );
}

export function TestimonialPanel({ testimonials = TESTIMONIALS }: { testimonials?: Testimonial[] }) {
  if (testimonials.length === 0) return null;

  return (
    <div
      className={
        testimonials.length === 1
          ? "max-w-[560px]"
          : "grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      }
    >
      {testimonials.map((t) => (
        <TestimonialCard key={t.name} testimonial={t} />
      ))}
    </div>
  );
}
