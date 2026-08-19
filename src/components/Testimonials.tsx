import React from 'react';
import { Star, ShieldCheck, Quote, ExternalLink } from 'lucide-react';
import { TESTIMONIALS, STORE_INFO } from '../data/storeData';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header with Google Rating Badge */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 mb-1">
              <div className="w-1 h-5 bg-gold"></div>
              <span className="text-xs font-bold tracking-widest text-[#B48A32] uppercase">
                Customer Experiences
              </span>
            </div>
            <h2 className="serif-font text-3xl sm:text-4xl font-bold text-navy">
              Loved by Eyewear Wearers Across Mathura
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Real feedback from local patrons who rely on Best Chashma Ghar for high-precision lenses, 
              stylish frames, and courteous service.
            </p>
          </div>

          {/* Google 4.9 Star Summary Card */}
          <div className="p-4 rounded-xl bg-[#F8F9FA] border border-slate-200 shadow-xs flex items-center gap-4 shrink-0">
            <div className="w-12 h-12 rounded-lg bg-navy flex items-center justify-center text-amber-400">
              <Star className="w-6 h-6 fill-amber-400 text-amber-400" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-bold serif-font text-navy">{STORE_INFO.rating}</span>
                <div className="flex items-center text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>
              <p className="text-xs text-slate-500 font-medium">
                Over <strong>{STORE_INFO.reviewCount} Google Reviews</strong>
              </p>
            </div>
          </div>
        </div>

        {/* 3 Paraphrased Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {TESTIMONIALS.map((review) => (
            <div
              key={review.id}
              id={`review-card-${review.id}`}
              className="rounded-2xl bg-[#F8F9FA] p-7 border border-slate-200/90 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between relative"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-slate-300/60 -rotate-6" />

              <div className="space-y-4">
                {/* Rating & Highlight Tag */}
                <div className="space-y-1.5">
                  <div className="flex items-center text-amber-500">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded bg-white text-navy border border-slate-200 uppercase tracking-wider">
                    {review.tag}
                  </span>
                </div>

                {/* Paraphrased Sentiment Comment */}
                <p className="text-sm text-slate-700 leading-relaxed italic">
                  &ldquo;{review.comment}&rdquo;
                </p>
              </div>

              {/* Reviewer Details Footer */}
              <div className="pt-5 mt-5 border-t border-slate-200/80 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-sm text-navy">{review.name}</h4>
                  <p className="text-xs text-slate-500">{review.location}</p>
                </div>
                <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{review.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Google Reviews link */}
        <div className="mt-12 text-center">
          <a
            href={STORE_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-bold text-navy hover:text-[#B48A32] transition-colors"
          >
            <span>Read all 132 Google Reviews for Best Chashma Ghar</span>
            <ExternalLink className="w-4 h-4 text-[#B48A32]" />
          </a>
        </div>

      </div>
    </section>
  );
};

