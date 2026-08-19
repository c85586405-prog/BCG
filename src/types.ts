export interface StoreInfo {
  name: string;
  category: string;
  rating: number;
  reviewCount: number;
  address: string;
  landmark: string;
  area: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
  displayPhone: string;
  hours: string;
  closingTime: string;
  ownerName: string;
  googleMapsUrl: string;
  googleMapsEmbedQuery: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  details: string[];
  icon: string;
  badge: string;
  actionText: string;
}

export interface WhyChoosePoint {
  id: string;
  title: string;
  description: string;
  icon: string;
  highlightText: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  location: string;
  rating: number;
  date: string;
  verified: boolean;
  comment: string;
  tag: string;
}

export interface EyewearCategory {
  id: string;
  title: string;
  tagline: string;
  description: string;
  features: string[];
  popularFor: string;
  badge: string;
}
