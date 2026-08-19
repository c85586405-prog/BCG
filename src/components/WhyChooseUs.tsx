import React from 'react';
import { Clock, HeartHandshake, Sparkles, Tag, CheckCircle, Award } from 'lucide-react';
import { WHY_CHOOSE_US, STORE_INFO } from '../data/storeData';

export const WhyChooseUs: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Clock':
        return <Clock className="w-5 h-5 text-[#B48A32]" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-5 h-5 text-[#B48A32]" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-[#B48A32]" />;
      case 'Tag':
        return <Tag className="w-5 h-5 text-[#B48A32]" />;
      default:
        return <Award className="w-5 h-5 text-[#B48A32]" />;
    }
  };

  return (
    <section id="why-us" className="py-20 bg-[#F8F9FA] border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center gap-2 mb-1">
            <div className="w-1 h-5 bg-gold"></div>
            <span className="text-xs font-bold tracking-widest text-[#B48A32] uppercase">
              Why Mathura Trusts Us
            </span>
          </div>
          <h2 className="serif-font text-3xl sm:text-4xl font-bold text-navy">
            The Best Chashma Ghar Difference
          </h2>
          <p className="text-base text-slate-600">
            With 132+ authentic 5-star Google ratings, here is why patients, professionals, and families across Mathura choose us for their vision care.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_US.map((point) => (
            <div
              key={point.id}
              id={`why-choose-${point.id}`}
              className="bg-white p-7 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md hover:border-slate-200 transition-all flex flex-col justify-between group"
            >
              <div className="space-y-4">
                {/* Icon box */}
                <div className="w-12 h-12 rounded-xl bg-navy flex items-center justify-center group-hover:scale-105 transition-transform shadow-xs">
                  {getIcon(point.icon)}
                </div>

                <div className="space-y-1">
                  <span className="text-[11px] font-bold text-[#B48A32] tracking-wider uppercase">
                    {point.highlightText}
                  </span>
                  <h3 className="serif-font text-lg font-bold text-navy group-hover:text-[#B48A32] transition-colors">
                    {point.title}
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {point.description}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center gap-1.5 text-xs text-navy font-semibold">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                <span>Verified in Reviews</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Trust Banner */}
        <div className="mt-12 p-6 sm:p-7 rounded-2xl bg-navy text-white shadow-lg flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="w-12 h-12 rounded-xl bg-white text-navy flex items-center justify-center font-bold text-xl serif-font shrink-0 mx-auto md:mx-0 shadow-sm">
              4.9
            </div>
            <div>
              <h4 className="serif-font text-base sm:text-lg font-bold text-white">Consistently High-Rated Optical Store in Mathura</h4>
              <p className="text-xs sm:text-sm text-slate-300">
                Backed by 132 Google reviews celebrating Bharat Bhai&apos;s hospitable service and genuine pricing.
              </p>
            </div>
          </div>

          <a
            href={`tel:${STORE_INFO.phone}`}
            className="shrink-0 bg-white text-navy px-6 py-2.5 rounded-full font-bold text-xs sm:text-sm hover:bg-slate-100 transition-colors shadow-sm"
          >
            Call Bharat Bhai: {STORE_INFO.displayPhone}
          </a>
        </div>

      </div>
    </section>
  );
};

