import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { EyewearShowcase } from './components/EyewearShowcase';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Testimonials } from './components/Testimonials';
import { LocationContact } from './components/LocationContact';
import { Footer } from './components/Footer';
import { Phone, MapPin } from 'lucide-react';
import { STORE_INFO } from './data/storeData';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-slate-800 font-sans selection:bg-[#B48A32]/20 selection:text-navy pb-16 sm:pb-0">
      {/* Sticky Top Header */}
      <Header />

      {/* Main Single Page Sections */}
      <main className="flex-grow">
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. About Section */}
        <About />

        {/* 3. Services Section (In-Store Shopping, In-Store Pickup, Home Delivery) */}
        <Services />

        {/* 4. Eyewear & Lens Range Showcase */}
        <EyewearShowcase />

        {/* 5. Why Choose Us (Derived from Customer Reviews) */}
        <WhyChooseUs />

        {/* 6. Testimonials Section */}
        <Testimonials />

        {/* 7. Store Hours & Contact / Interactive Location Map */}
        <LocationContact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Mobile Fixed Bottom Quick Action Bar */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-navy/95 backdrop-blur-md border-t border-slate-800 p-2.5 flex items-center gap-2 shadow-2xl">
        <a
          href={`tel:${STORE_INFO.phone}`}
          className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-3 rounded-lg bg-white hover:bg-slate-100 text-navy font-bold text-sm shadow-md active:scale-95 transition-all"
        >
          <Phone className="w-4 h-4 text-[#B48A32]" />
          <span>Call 090585 42504</span>
        </a>
        <a
          href={STORE_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm border border-slate-700 active:scale-95 transition-all"
        >
          <MapPin className="w-4 h-4 text-[#B48A32]" />
          <span>Get Directions</span>
        </a>
      </div>
    </div>
  );
}

