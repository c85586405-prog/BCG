import React from 'react';
import { Phone, MapPin, Star, ShieldCheck, Truck, Sparkles, CheckCircle2, Award, Clock } from 'lucide-react';
import { STORE_INFO } from '../data/storeData';

interface HeroProps {
  onOpenConsultation?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenConsultation }) => {
  return (
    <section className="relative overflow-hidden bg-[#F8F9FA] text-[#1E293B] pt-10 pb-16 lg:pt-14 lg:pb-24 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Main Hero Copy (7 cols) */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Rating pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs sm:text-sm text-slate-700 shadow-xs mx-auto lg:mx-0">
              <div className="flex items-center text-amber-500 font-bold">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400 mr-1" />
                <span>4.9 ★</span>
              </div>
              <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">
                (132 Verified Google Reviews)
              </span>
              <span className="hidden sm:inline text-slate-300">•</span>
              <span className="hidden sm:inline-flex items-center gap-1 text-emerald-700 font-medium text-xs">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Verified Optician</span>
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="serif-font text-4xl sm:text-5xl lg:text-6xl font-bold text-navy leading-tight tracking-tight">
                Mathura&apos;s Trusted <br />
                <span className="accent-gold">Name in Eyewear</span>
              </h1>
              <p className="text-sm font-semibold text-slate-500 tracking-wider uppercase pt-1">
                Best Chashma Ghar • Radha Nagar, Krishna Nagar, Mathura
              </p>
            </div>

            {/* Value Proposition Description */}
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Experience premium eye care and personalized frame fittings with <strong className="text-navy font-semibold">Bharat Bhai</strong>. 
              Providing the Mathura community with precision prescription lenses, blue-cut computer shields, and on-time service.
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              {/* Call Now Button */}
              <a
                href={`tel:${STORE_INFO.phone}`}
                id="hero-call-now-btn"
                className="w-full sm:w-auto bg-navy text-white px-8 py-3.5 rounded-lg font-bold text-sm sm:text-base shadow-md hover:bg-slate-800 transition-all flex items-center justify-center gap-2.5 active:scale-95"
              >
                <Phone className="w-4 h-4" />
                <span>Call Now: {STORE_INFO.displayPhone}</span>
              </a>

              {/* Get Directions Button */}
              <a
                href={STORE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-get-directions-btn"
                className="w-full sm:w-auto border-2 border-navy text-navy px-8 py-3.5 rounded-lg font-bold text-sm sm:text-base hover:bg-navy hover:text-white transition-all flex items-center justify-center gap-2"
              >
                <MapPin className="w-4 h-4 text-[#B48A32]" />
                <span>Get Directions</span>
              </a>
            </div>

            {/* Micro details grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 text-left">
              <div className="glass-card p-4 rounded-xl shadow-xs">
                <h4 className="text-xs uppercase font-bold text-slate-400 mb-1 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#B48A32]" />
                  <span>Location</span>
                </h4>
                <p className="text-xs sm:text-sm font-medium text-slate-800">
                  Opp. Deep Nursing Home, Radha Nagar, Shankar Vihar, Mathura 281001
                </p>
              </div>

              <div className="glass-card p-4 rounded-xl shadow-xs">
                <h4 className="text-xs uppercase font-bold text-slate-400 mb-1 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#B48A32]" />
                  <span>Store Hours</span>
                </h4>
                <p className="text-xs sm:text-sm font-medium text-slate-800">
                  Open Daily: 10:00 AM – 9:00 PM (Closes at 9 PM)
                </p>
              </div>
            </div>

          </div>

          {/* Optical Showcase Visual Card (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Clean Navy Services Preview Card */}
            <div className="bg-navy text-white p-6 sm:p-7 rounded-2xl shadow-xl space-y-5">
              <div className="flex items-center justify-between border-b border-slate-700/80 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-6 bg-gold rounded-full"></div>
                  <h3 className="serif-font text-xl font-bold text-white">Our Services</h3>
                </div>
                <span className="text-xs font-semibold text-[#B48A32] bg-white/10 px-2.5 py-1 rounded-full">
                  Mathura City
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3.5 p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-[#B48A32]/20 flex items-center justify-center text-amber-300 text-lg shrink-0">
                    👓
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">In-Store Shopping & Fitting</h4>
                    <p className="text-xs text-slate-300">Customized face fitting with Bharat Bhai</p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-[#B48A32]/20 flex items-center justify-center text-amber-300 text-lg shrink-0">
                    🛍️
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">In-Store Pickup</h4>
                    <p className="text-xs text-slate-300">Fast lens processing with zero waiting</p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-[#B48A32]/20 flex items-center justify-center text-amber-300 text-lg shrink-0">
                    🚚
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Home Delivery</h4>
                    <p className="text-xs text-slate-300">Direct doorstep delivery across Mathura</p>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-700/80 flex items-center justify-between text-xs text-slate-300">
                <span>Opp. Deep Nursing Home</span>
                <a
                  href={`tel:${STORE_INFO.phone}`}
                  className="text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-1"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call {STORE_INFO.displayPhone}</span>
                </a>
              </div>
            </div>

            {/* Subtle review snippet pill */}
            <div className="p-4 bg-white rounded-xl border-l-4 border-gold shadow-xs border border-slate-100">
              <p className="text-xs italic leading-relaxed text-slate-700">
                &ldquo;Bharat Bhai&apos;s professional advice helped me pick the perfect frame. The delivery was remarkably fast!&rdquo;
              </p>
              <span className="block mt-1.5 text-[11px] font-bold text-navy uppercase tracking-wider">
                — Verified Customer Review (5.0 ★)
              </span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

