import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/siteContent';

function FiveStars() {
  return (
    <div className="flex items-center gap-0.5 text-amber-400" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, index) => (
        <Star key={index} className="w-4 h-4 fill-amber-400 text-amber-400" aria-hidden="true" />
      ))}
    </div>
  );
}

export function ReviewsSection() {
  return (
    <section id="reviews" className="bg-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F172A]">
            <FiveStars />
            <span className="tabular-nums">4.9/5</span>
          </div>
          <h2
            className="mt-2 font-display font-bold text-[#0F172A] text-3xl sm:text-4xl tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            4.9/5 Average Rating from 500+ Happy Clients
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            Real feedback from homeowners, renters, and property managers who trust SparklePure
            every week.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between p-7 rounded-2xl bg-[#F1F5F9]/70 border border-slate-200/80"
            >
              <div>
                <FiveStars />
                <blockquote className="mt-4 text-sm sm:text-base text-[#0F172A] leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/80">
                <p className="font-display font-bold text-sm text-[#0F172A]">{review.name}</p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {review.location} <span aria-hidden="true">·</span> {review.service}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
