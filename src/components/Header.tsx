import React, { useState, useEffect } from 'react';
import { Phone, MapPin, Menu, X, Glasses, Clock, Star } from 'lucide-react';
import { STORE_INFO } from '../data/storeData';

interface HeaderProps {
  onOpenConsultation?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenConsultation }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Eyewear', href: '#eyewear' },
    { label: 'Why Us', href: '#why-us' },
    { label: 'Reviews', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-50 transition-all duration-300">
      {/* Top micro bar */}
      <div className="bg-slate-100 text-slate-600 text-xs py-1.5 px-4 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 font-medium">
              <MapPin className="w-3.5 h-3.5 text-[#B48A32] shrink-0" />
              <span>Opp. Deep Nursing Home, Radha Nagar, Mathura</span>
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-slate-500">
              <Clock className="w-3.5 h-3.5 text-[#B48A32] shrink-0" />
              <span>Open Daily: 10:00 AM – 9:00 PM</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-900 px-2 py-0.5 rounded border border-amber-200/80 font-semibold text-[11px]">
              <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
              <span>4.9 ★ (132 Reviews)</span>
            </span>
            <a
              href={`tel:${STORE_INFO.phone}`}
              className="text-[#0F172A] hover:text-[#B48A32] font-semibold transition-colors flex items-center gap-1"
            >
              <Phone className="w-3 h-3 text-[#B48A32]" />
              <span>{STORE_INFO.displayPhone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100 py-3'
            : 'bg-white border-b border-slate-100 py-4 shadow-xs'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-2.5 group" id="brand-logo">
            <div className="w-8 h-8 bg-[#0F172A] flex items-center justify-center rounded-md shadow-sm group-hover:bg-slate-800 transition-colors">
              <span className="text-white font-bold italic text-base">B</span>
            </div>
            <div>
              <span className="serif-font text-xl font-bold tracking-tight text-[#0F172A]">
                Best Chashma Ghar
              </span>
              <p className="text-[10px] text-[#B48A32] font-semibold tracking-wider uppercase">
                Optician & Eyewear • Mathura
              </p>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-600">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-[#B48A32] transition-colors py-1 relative"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={`tel:${STORE_INFO.phone}`}
              id="header-call-btn"
              className="bg-[#0F172A] text-white px-6 py-2 rounded-full font-bold text-sm hover:bg-slate-800 transition-all shadow-sm active:scale-95 flex items-center gap-2"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call Now</span>
            </a>
            <a
              href="#contact"
              id="header-directions-btn"
              className="border border-slate-200 text-slate-700 px-4 py-2 rounded-full font-medium text-sm hover:border-[#0F172A] hover:text-[#0F172A] transition-all flex items-center gap-1.5"
            >
              <MapPin className="w-3.5 h-3.5 text-[#B48A32]" />
              <span>Directions</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex sm:hidden items-center gap-2">
            <a
              href={`tel:${STORE_INFO.phone}`}
              className="px-3 py-1.5 rounded-full bg-[#0F172A] text-white font-bold text-xs flex items-center gap-1"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call</span>
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition-colors focus:outline-none"
              aria-label="Toggle Menu"
              id="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="sm:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-5 space-y-3 animate-in fade-in slide-in-from-top-2">
            <div className="grid grid-cols-2 gap-2 pt-2 pb-2">
              <a
                href={`tel:${STORE_INFO.phone}`}
                className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-full bg-[#0F172A] text-white font-bold text-sm shadow-sm"
              >
                <Phone className="w-4 h-4" />
                <span>090585 42504</span>
              </a>
              <a
                href={STORE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-full bg-slate-100 text-slate-800 font-medium text-sm border border-slate-200"
              >
                <MapPin className="w-4 h-4 text-[#B48A32]" />
                <span>Directions</span>
              </a>
            </div>

            <div className="border-t border-slate-100 pt-3 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:text-[#B48A32] hover:bg-slate-50"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="bg-[#F8F9FA] p-3 rounded-xl border border-slate-200 text-xs text-slate-600 space-y-1">
              <p className="text-slate-800 font-medium">📍 Opp. Deep Nursing Home, Radha Nagar, Mathura</p>
              <p className="text-[#B48A32] font-semibold">🕒 Open Daily: Closes 9:00 PM</p>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

