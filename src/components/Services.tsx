import React from 'react';
import { Store, ShoppingBag, Truck, Check, ArrowRight, Phone } from 'lucide-react';
import { SERVICES, STORE_INFO } from '../data/storeData';

interface ServicesProps {
  onSelectService?: (serviceId: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const getServiceEmoji = (id: string) => {
    switch (id) {
      case 'in-store-shopping':
        return '👓';
      case 'in-store-pickup':
        return '🛍️';
      case 'home-delivery':
        return '🚚';
      default:
        return '👓';
    }
  };

  return (
    <section id="services" className="py-20 bg-[#F8F9FA] border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center gap-2 mb-1">
            <div className="w-1 h-5 bg-gold"></div>
            <span className="text-xs font-bold tracking-widest text-[#B48A32] uppercase">
              How We Serve You
            </span>
          </div>
          <h2 className="serif-font text-3xl sm:text-4xl font-bold text-navy">
            Convenient Services Tailored to Your Needs
          </h2>
          <p className="text-base text-slate-600">
            Whether you prefer browsing frames in person, quick pickup on the go, or direct doorstep delivery, 
            Best Chashma Ghar delivers an effortless eyewear experience.
          </p>
        </div>

        {/* Three Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              id={`service-card-${service.id}`}
              className="bg-white p-7 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md hover:border-slate-200 transition-all flex flex-col justify-between group"
            >
              <div className="space-y-5">
                {/* Icon & Badge */}
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-navy flex items-center justify-center text-xl shadow-xs group-hover:scale-105 transition-transform">
                    {getServiceEmoji(service.id)}
                  </div>
                  <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700 uppercase tracking-wider">
                    {service.badge}
                  </span>
                </div>

                {/* Title & Short Description */}
                <div className="space-y-2">
                  <h3 className="serif-font text-xl font-bold text-navy group-hover:text-[#B48A32] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {service.shortDesc}
                  </p>
                </div>

                {/* Key Points */}
                <div className="pt-3 space-y-2 border-t border-slate-100">
                  {service.details.map((detail, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-600">
                      <div className="mt-0.5 text-green-600 font-bold text-xs">✓</div>
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Action Link */}
              <div className="pt-6 mt-4 border-t border-slate-100 flex items-center justify-between">
                <a
                  href={`tel:${STORE_INFO.phone}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-navy hover:text-[#B48A32] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#B48A32]" />
                  <span>Inquire / Call</span>
                </a>
                <a
                  href={service.id === 'in-store-shopping' ? '#contact' : `tel:${STORE_INFO.phone}`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#B48A32] hover:underline"
                >
                  <span>{service.actionText}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Note banner */}
        <div className="mt-12 rounded-2xl bg-navy text-white p-6 sm:p-7 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left space-y-1">
            <h4 className="serif-font font-bold text-base sm:text-lg text-white">
              Need same-day prescription lens replacement or home delivery?
            </h4>
            <p className="text-xs sm:text-sm text-slate-300">
              Call us directly at <strong className="text-white">{STORE_INFO.displayPhone}</strong> to confirm power availability and delivery timing.
            </p>
          </div>
          <a
            href={`tel:${STORE_INFO.phone}`}
            className="shrink-0 bg-white text-navy px-6 py-2.5 rounded-full font-bold text-xs sm:text-sm hover:bg-slate-100 transition-colors shadow-sm"
          >
            Call {STORE_INFO.displayPhone}
          </a>
        </div>

      </div>
    </section>
  );
};

