import React, { useState } from 'react';
import { MapPin, Phone, Clock, Send, CheckCircle2, Navigation, Copy, Check, MessageSquare } from 'lucide-react';
import { STORE_INFO } from '../data/storeData';

export const LocationContact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    serviceInterest: 'In-Store Frame Styling',
    message: ''
  });

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(STORE_INFO.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;
    setFormSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 bg-[#F8F9FA] border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 mb-1">
            <div className="w-1 h-5 bg-gold"></div>
            <span className="text-xs font-bold tracking-widest text-[#B48A32] uppercase">
              Visit & Contact Us
            </span>
          </div>
          <h2 className="serif-font text-3xl sm:text-4xl font-bold text-navy">
            Store Hours & Location in Mathura
          </h2>
          <p className="text-base text-slate-600">
            Conveniently located in Krishna Nagar, Radha Nagar, opposite Deep Nursing Home. 
            Drop in anytime daily until 9:00 PM or contact us for home delivery inquiries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Contact Details, Hours & Interactive Map Placeholder (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* 3 Detail Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              
              {/* Address Card */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-navy text-white flex items-center justify-center shadow-xs">
                    <MapPin className="w-5 h-5 text-[#B48A32]" />
                  </div>
                  <h4 className="serif-font font-bold text-sm text-navy">Our Location</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Opposite Deep Nursing Home, Radha Nagar, Shankar Vihar, Krishna Nagar, Mathura, UP 281001
                  </p>
                </div>
                <button
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-navy hover:text-[#B48A32] transition-colors pt-2 border-t border-slate-100 cursor-pointer"
                >
                  {copied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3 text-[#B48A32]" />}
                  <span>{copied ? 'Address Copied!' : 'Copy Full Address'}</span>
                </button>
              </div>

              {/* Phone Card */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-navy text-white flex items-center justify-center shadow-xs">
                    <Phone className="w-5 h-5 text-[#B48A32]" />
                  </div>
                  <h4 className="serif-font font-bold text-sm text-navy">Call / WhatsApp</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Speak directly with Bharat Bhai & the optometry counter team.
                  </p>
                  <p className="font-bold text-sm text-navy">
                    {STORE_INFO.displayPhone}
                  </p>
                </div>
                <a
                  href={`tel:${STORE_INFO.phone}`}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-navy hover:text-[#B48A32] transition-colors pt-2 border-t border-slate-100"
                >
                  <Phone className="w-3 h-3 text-[#B48A32]" />
                  <span>Click to Call Now</span>
                </a>
              </div>

              {/* Hours Card */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-navy text-white flex items-center justify-center shadow-xs">
                    <Clock className="w-5 h-5 text-[#B48A32]" />
                  </div>
                  <h4 className="serif-font font-bold text-sm text-navy">Store Hours</h4>
                  <div className="space-y-1">
                    <span className="inline-block text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                      Open Daily
                    </span>
                    <p className="text-xs text-slate-700 font-semibold pt-1">
                      10:00 AM – 9:00 PM
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Closes daily at 9:00 PM
                    </p>
                  </div>
                </div>
                <span className="text-[11px] text-slate-500 pt-2 border-t border-slate-100 font-medium">
                  Open Sunday & Holidays
                </span>
              </div>

            </div>

            {/* Embedded Google Maps Placeholder & Navigation Box */}
            <div className="rounded-2xl border border-slate-200 overflow-hidden shadow-sm bg-navy text-white">
              
              {/* Map Header Bar */}
              <div className="px-5 py-3.5 bg-slate-950 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#B48A32]" />
                  <span className="text-xs sm:text-sm font-semibold text-white">
                    Krishna Nagar, Mathura • Opposite Deep Nursing Home
                  </span>
                </div>
                <a
                  href={STORE_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-navy hover:bg-slate-100 font-bold text-xs transition-colors shadow-xs"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#B48A32]" />
                  <span>Open in Google Maps</span>
                </a>
              </div>

              {/* Embedded Interactive Map Frame */}
              <div className="relative w-full h-72 sm:h-80 bg-slate-800">
                <iframe
                  title="Best Chashma Ghar Mathura Location Map"
                  src="https://maps.google.com/maps?q=Radha+Nagar+Krishna+Nagar+Mathura+Uttar+Pradesh+281001&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0 filter contrast-95 opacity-90"
                  loading="lazy"
                  allowFullScreen
                ></iframe>

                {/* Floating Map Pin Badge */}
                <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-xs bg-navy/95 backdrop-blur-md p-3.5 rounded-xl border border-slate-700 shadow-xl text-xs space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-white">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span>Best Chashma Ghar (Optician)</span>
                  </div>
                  <p className="text-slate-300 text-[11px]">
                    Opp. Deep Nursing Home, Radha Nagar, Shankar Vihar, Krishna Nagar, Mathura 281001
                  </p>
                  <div className="pt-1 flex items-center justify-between text-[#B48A32] font-semibold text-[11px]">
                    <span>4.9 ★ (132 Reviews)</span>
                    <span className="text-emerald-400">Open till 9:00 PM</span>
                  </div>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Quick Callback & Prescription Inquiries (5 cols) */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 space-y-6 shadow-sm">
              
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[#B48A32]">
                  <MessageSquare className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">Quick Inquiry & Callback</span>
                </div>
                <h3 className="serif-font text-xl sm:text-2xl font-bold text-navy">
                  Contact Bharat Bhai
                </h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  Have a question about lens availability, frame trials, or home delivery in Mathura? Send a message or request a quick phone callback.
                </p>
              </div>

              {formSubmitted ? (
                <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h4 className="font-bold text-base text-emerald-900 serif-font">Inquiry Received!</h4>
                  <p className="text-xs text-emerald-800 leading-relaxed">
                    Thank you, <strong className="text-emerald-950">{formData.name}</strong>. Bharat Bhai or our optical assistant will call you shortly at <strong className="text-emerald-950">{formData.phone}</strong>.
                  </p>
                  <div className="pt-3">
                    <button
                      onClick={() => {
                        setFormSubmitted(false);
                        setFormData({ name: '', phone: '', serviceInterest: 'In-Store Frame Styling', message: '' });
                      }}
                      className="text-xs font-bold text-navy hover:text-[#B48A32] underline cursor-pointer"
                    >
                      Send another inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4" id="inquiry-form">
                  <div>
                    <label className="block text-xs font-bold text-navy mb-1" htmlFor="input-name">
                      Your Full Name *
                    </label>
                    <input
                      id="input-name"
                      type="text"
                      required
                      placeholder="e.g. Ramesh Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#B48A32] focus:border-transparent transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-navy mb-1" htmlFor="input-phone">
                      Mobile Number (for callback) *
                    </label>
                    <input
                      id="input-phone"
                      type="tel"
                      required
                      placeholder="e.g. 098765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#B48A32] focus:border-transparent transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-navy mb-1" htmlFor="input-service">
                      Service / Product Needed
                    </label>
                    <select
                      id="input-service"
                      value={formData.serviceInterest}
                      onChange={(e) => setFormData({ ...formData, serviceInterest: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#B48A32] focus:border-transparent transition-all"
                    >
                      <option value="In-Store Frame Styling">In-Store Frame Trial & Styling</option>
                      <option value="Blue-Cut Computer Glasses">Blue-Cut Computer Lenses</option>
                      <option value="Progressive / Bifocal Lenses">Progressive / Bifocal Lenses</option>
                      <option value="Home Delivery Across Mathura">Home Delivery Inquiry</option>
                      <option value="Urgent Lens Replacement">Urgent Same-Day Lens Replacement</option>
                      <option value="Sunglasses & Contact Lenses">Sunglasses / Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-navy mb-1" htmlFor="input-message">
                      Note or Eye Prescription Details (Optional)
                    </label>
                    <textarea
                      id="input-message"
                      rows={3}
                      placeholder="Mention your eye power, preferred frame style, or any specific requirements..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#B48A32] focus:border-transparent transition-all"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    id="submit-inquiry-btn"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-navy hover:bg-slate-800 text-white font-bold text-sm shadow-sm transition-all active:scale-95 cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-[#B48A32]" />
                    <span>Request Callback / Inquire</span>
                  </button>

                  <div className="pt-2 text-center">
                    <p className="text-[11px] text-slate-500">
                      Or call directly for immediate assistance:{' '}
                      <a href={`tel:${STORE_INFO.phone}`} className="font-bold text-navy hover:text-[#B48A32] underline">
                        {STORE_INFO.displayPhone}
                      </a>
                    </p>
                  </div>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

