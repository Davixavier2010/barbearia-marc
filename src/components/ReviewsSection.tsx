import React from 'react';
import { Star, ArrowUpRight } from 'lucide-react';
import { BARBERSHOP_INFO, REVIEWS } from '../data/barbershop';

export const ReviewsSection: React.FC = () => {
  return (
    <section id="avaliacoes" className="border-b border-white/10 bg-[#131417] py-20 md:py-24">
      <div className="mx-auto max-w-[1140px] px-5">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2 text-[#D49B4B]">
              {[...Array(5)].map((_, idx) => (
                <Star key={idx} className="h-5 w-5 fill-current" />
              ))}
              <span className="tabular-nums ml-1 text-sm font-bold text-[#F4F4F2]">
                {BARBERSHOP_INFO.googleRating.toFixed(1)} de 5.0
              </span>
            </div>
            <h2 className="font-display text-4xl font-bold tracking-[-0.02em] text-[#F4F4F2] uppercase sm:text-5xl">
              {BARBERSHOP_INFO.googleReviewCount} Avaliações 5 Estrelas
            </h2>
          </div>

          <a
            href={BARBERSHOP_INFO.address.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-[#1A1C20] px-5 py-2.5 text-xs font-semibold text-[#F4F4F2] transition-colors hover:border-white/35"
          >
            <span>Ver no Google Maps</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#A1A6B0]" />
          </a>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-white/12 bg-[#1A1C20] p-6"
            >
              <div>
                <div className="flex items-center gap-1 text-[#D49B4B]">
                  {[...Array(review.rating)].map((_, idx) => (
                    <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#F4F4F2]">“{review.text}”</p>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4">
                <p className="text-sm font-bold text-[#F4F4F2]">{review.author}</p>
                <p className="mt-0.5 text-xs text-[#A1A6B0]">
                  {review.dateLabel}
                  {review.barberMentioned ? ` • Com ${review.barberMentioned}` : ''}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
