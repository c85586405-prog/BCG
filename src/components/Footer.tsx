import React from 'react';
import { Glasses, Phone, MapPin, Clock, Star } from 'lucide-react';
import { STORE_INFO } from '../data/storeData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-navy text-slate-400 text-sm border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Brand Col (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white text-navy flex items-center justify-center font-bold shadow-md">
                <Glasses className="w-5 h-5 text-[#B48A32]" />
              </div>
              <div>
                <span className="serif-font font-bold text-xl text-white">
                  Best Chashma Ghar
                </span>
                <p className="text-xs text-[#B48A32] font-semibold">
                  Optician & Eyewear Store • Mathura
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 max-w-md leading-relaxed">
              Mathura&apos;s trusted optical eyewear destination for precision prescription spectacles, blue-cut computer glasses, progressive lenses, and personalized frame fittings by Bharat Bhai.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-slate-300">
              <div className="flex items-center text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="font-bold text-white">4.9 / 5</span>
              <span className="text-slate-500">•</span>
              <span>132 Google Reviews</span>
            </div>
          </div>

          {/* Quick Navigation (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-bold text-xs text-white uppercase tracking-widest text-[#B48A32]">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#about" className="hover:text-white transition-colors">About Best Chashma Ghar</a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">Our Services (In-Store, Pickup, Delivery)</a>
              </li>
              <li>
                <a href="#eyewear" className="hover:text-white transition-colors">Prescription & Blue-Cut Lenses</a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-white transition-colors">Why Choose Us</a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-white transition-colors">Customer Testimonials</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">Store Hours & Google Map</a>
              </li>
            </ul>
          </div>

          {/* Contact Details (4 cols) */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="font-bold text-xs text-white uppercase tracking-widest text-[#B48A32]">
              Store Information
            </h4>
            
            <div className="space-y-2.5 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B48A32] shrink-0 mt-0.5" />
                <span>
                  Opposite Deep Nursing Home, Radha Nagar, Shankar Vihar, Krishna Nagar, Mathura, Uttar Pradesh 281001
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#B48A32] shrink-0" />
                <a href={`tel:${STORE_INFO.phone}`} className="hover:text-white transition-colors font-semibold text-white">
                  {STORE_INFO.displayPhone}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#B48A32] shrink-0" />
                <span>Open daily, closes 9:00 PM</span>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={STORE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B48A32] hover:underline"
              >
                <span>Get directions on Google Maps →</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Copyright line */}
        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} Best Chashma Ghar. All rights reserved.
          </p>
          <p className="flex items-center gap-1 text-slate-400">
            <span>Serving Krishna Nagar, Radha Nagar & Mathura with clarity & trust.</span>
          </p>
        </div>

      </div>
    </footer>
  );
};

