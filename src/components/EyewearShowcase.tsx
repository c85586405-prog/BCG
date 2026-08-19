import React, { useState } from 'react';
import { Eye, Shield, Sun, Laptop, Check, Phone, ArrowRight, Sparkles } from 'lucide-react';
import { EYEWEAR_CATEGORIES, STORE_INFO } from '../data/storeData';

export const EyewearShowcase: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState(EYEWEAR_CATEGORIES[0].id);

  const currentCategory = EYEWEAR_CATEGORIES.find((c) => c.id === activeCategory) || EYEWEAR_CATEGORIES[0];

  const getCategoryIcon = (id: string) => {
    switch (id) {
      case 'computer-bluecut':
        return <Laptop className="w-4 h-4" />;
      case 'prescription-specs':
        return <Eye className="w-4 h-4" />;
      case 'progressive-bifocal':
        return <Shield className="w-4 h-4" />;
      case 'polarized-sunglasses':
        return <Sun className="w-4 h-4" />;
      default:
        return <Eye className="w-4 h-4" />;
    }
  };

  return (
    <section id="eyewear" className="py-20 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 mb-1">
            <div className="w-1 h-5 bg-gold"></div>
            <span className="text-xs font-bold tracking-widest text-[#B48A32] uppercase">
              Our Eyewear & Lens Range
            </span>
          </div>
          <h2 className="serif-font text-3xl sm:text-4xl font-bold text-navy">
            Precision Optics for Every Vision Need
          </h2>
          <p className="text-base text-slate-600">
            From blue-light computer shields to high-definition progressive lenses, explore the optical solutions 
            crafted with precision at Best Chashma Ghar.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10">
          {EYEWEAR_CATEGORIES.map((cat) => {
            const isSelected = cat.id === activeCategory;
            return (
              <button
                key={cat.id}
                id={`filter-btn-${cat.id}`}
                onClick={() => setActiveCategory(cat.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-navy text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-900'
                }`}
              >
                <span className={isSelected ? 'text-[#B48A32]' : 'text-slate-500'}>
                  {getCategoryIcon(cat.id)}
                </span>
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Category Feature Display Box */}
        <div className="rounded-2xl bg-navy text-white p-6 sm:p-10 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Detail Panel (7 cols) */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-white/10 text-amber-300 border border-white/10">
                  {currentCategory.badge}
                </span>
                <span className="text-xs text-slate-300">Recommended in Mathura</span>
              </div>

              <div className="space-y-2">
                <h3 className="serif-font text-2xl sm:text-3xl font-bold text-white">
                  {currentCategory.title}
                </h3>
                <p className="text-[#B48A32] text-sm sm:text-base font-semibold">
                  {currentCategory.tagline}
                </p>
              </div>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {currentCategory.description}
              </p>

              {/* Bullet Features */}
              <div className="space-y-2.5 pt-2">
                {currentCategory.features.map((feat, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-sm text-slate-200">
                    <div className="text-green-400 font-bold text-sm">✓</div>
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 text-xs text-slate-400">
                <strong className="text-slate-200">Best Suited For:</strong> {currentCategory.popularFor}
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex flex-wrap items-center gap-3">
                <a
                  href={`tel:${STORE_INFO.phone}`}
                  className="bg-white text-navy px-6 py-2.5 rounded-full font-bold text-xs sm:text-sm hover:bg-slate-100 transition-colors shadow-sm inline-flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 text-[#B48A32]" />
                  <span>Check Power / Pricing: 090585 42504</span>
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-medium border border-white/15 transition-colors"
                >
                  <span>Visit Store in Krishna Nagar</span>
                </a>
              </div>
            </div>

            {/* Right Optical Specs Specsheet (5 cols) */}
            <div className="lg:col-span-5 bg-white/5 rounded-2xl p-6 border border-white/10 space-y-4">
              <div className="flex items-center gap-2.5 text-[#B48A32] border-b border-white/10 pb-3">
                <Sparkles className="w-5 h-5" />
                <h4 className="serif-font font-bold text-white text-base">Optician Fitting Standards</h4>
              </div>

              <ul className="space-y-3 text-xs text-slate-300">
                <li className="flex items-start justify-between gap-4 border-b border-white/5 pb-2">
                  <span className="text-slate-400">Lens Materials:</span>
                  <span className="font-semibold text-white text-right">CR-39, Polycarbonate, High-Index 1.67/1.74</span>
                </li>
                <li className="flex items-start justify-between gap-4 border-b border-white/5 pb-2">
                  <span className="text-slate-400">Coatings Available:</span>
                  <span className="font-semibold text-white text-right">Anti-Glare, Blue-Shield, Oleophobic Anti-Smudge</span>
                </li>
                <li className="flex items-start justify-between gap-4 border-b border-white/5 pb-2">
                  <span className="text-slate-400">Frame Types:</span>
                  <span className="font-semibold text-white text-right">Full Rim, Semi-Rimless, Rimless, Flexible TR90</span>
                </li>
                <li className="flex items-start justify-between gap-4">
                  <span className="text-slate-400">Fitting Turnaround:</span>
                  <span className="font-semibold text-emerald-400 text-right">Fast On-Time Delivery / Same-Day options</span>
                </li>
              </ul>

              <div className="p-3 rounded-lg bg-black/20 text-center text-xs text-slate-300 border border-white/5">
                Bring your eye prescription or let our team test your existing spectacles.
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

