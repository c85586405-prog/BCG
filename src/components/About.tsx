import React from 'react';
import { ShieldCheck, HeartHandshake, Award, Check, Phone, ArrowRight } from 'lucide-react';
import { STORE_INFO } from '../data/storeData';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Story & Information (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-1 h-6 bg-gold"></div>
                <span className="text-xs font-bold tracking-widest text-[#B48A32] uppercase">
                  About Best Chashma Ghar
                </span>
              </div>
              <h2 className="serif-font text-3xl sm:text-4xl font-bold text-navy leading-tight">
                Mathura&apos;s Trusted Optician for Quality Eyewear & Personalized Care
              </h2>
            </div>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Located conveniently in Krishna Nagar opposite Deep Nursing Home, <strong className="text-navy font-semibold">Best Chashma Ghar</strong> has 
              earned the trust of Mathura residents as a premier destination for prescription spectacles, trendy sunglasses, and advanced optical lenses. 
            </p>

            <p className="text-slate-600 leading-relaxed">
              Under the expert and hospitable stewardship of <strong className="text-navy font-semibold">Bharat Bhai</strong>, our store blends 
              state-of-the-art vision precision with warm, patient consultation. Whether you are choosing your child&apos;s first school spectacles, upgrading to 
              ergonomic blue-cut glasses for office work, or selecting high-index progressive lenses, we ensure a seamless, comfortable fit at honest, transparent prices.
            </p>

            {/* Core Values Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              <div className="flex items-start gap-2.5">
                <div className="mt-1 text-green-600 font-bold text-sm">✓</div>
                <span className="text-sm font-medium text-slate-700">100% Prescription Power Accuracy</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="mt-1 text-green-600 font-bold text-sm">✓</div>
                <span className="text-sm font-medium text-slate-700">Courteous, Non-Pushy Consultation</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="mt-1 text-green-600 font-bold text-sm">✓</div>
                <span className="text-sm font-medium text-slate-700">Budget-Friendly to Designer Frames</span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="mt-1 text-green-600 font-bold text-sm">✓</div>
                <span className="text-sm font-medium text-slate-700">Prompt Delivery Across Mathura</span>
              </div>
            </div>

            {/* Quick Consultation CTA */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a
                href={`tel:${STORE_INFO.phone}`}
                className="bg-navy text-white px-6 py-2.5 rounded-full font-bold text-sm hover:bg-slate-800 transition-colors inline-flex items-center gap-2"
              >
                <Phone className="w-4 h-4 text-[#B48A32]" />
                <span>Speak with Bharat Bhai</span>
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B48A32] hover:underline transition-colors"
              >
                <span>Explore our services</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

          </div>

          {/* Right Column: Visual Trust Metric Cards (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            
            <div className="bg-[#F8F9FA] p-6 rounded-2xl border border-slate-200/90 shadow-xs space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-navy text-white flex items-center justify-center font-bold shadow-sm">
                  <HeartHandshake className="w-5 h-5 text-[#B48A32]" />
                </div>
                <div>
                  <h3 className="serif-font font-bold text-lg text-navy">Personalized Service Guarantee</h3>
                  <p className="text-xs text-slate-500">Every frame adjusted for your comfort</p>
                </div>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                We believe clear sight should never be complicated. Our team helps you evaluate frame weight, pupillary distance, and lens coatings with zero sales pressure.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-5 rounded-xl bg-navy text-white space-y-1 shadow-sm">
                <div className="text-3xl font-bold serif-font text-amber-400">4.9 ★</div>
                <div className="text-xs text-slate-300 font-medium">Google Rating</div>
                <p className="text-[11px] text-slate-400">Based on 132 authentic reviews</p>
              </div>

              <div className="p-5 rounded-xl bg-navy text-white space-y-1 shadow-sm">
                <div className="text-3xl font-bold serif-font text-amber-400">7 Days</div>
                <div className="text-xs text-slate-300 font-medium">Open Every Day</div>
                <p className="text-[11px] text-slate-400">Open until 9:00 PM</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-amber-50/60 border border-amber-200/70 text-xs text-slate-800 flex items-center gap-3">
              <Award className="w-5 h-5 text-[#B48A32] shrink-0" />
              <span>
                <strong className="text-navy">Mathura&apos;s Top Choice:</strong> Highly rated for prompt delivery, friendly owner behavior, and budget-friendly pricing.
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

