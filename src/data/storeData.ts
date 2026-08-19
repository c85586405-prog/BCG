import { StoreInfo, ServiceItem, WhyChoosePoint, TestimonialItem, EyewearCategory } from '../types';

export const STORE_INFO: StoreInfo = {
  name: "Best Chashma Ghar",
  category: "Optician & Eyewear Store",
  rating: 4.9,
  reviewCount: 132,
  address: "Opposite Deep Nursing Home, Radha Nagar, Shankar Vihar, Krishna Nagar, Mathura, Uttar Pradesh 281001",
  landmark: "Opposite Deep Nursing Home",
  area: "Radha Nagar, Shankar Vihar, Krishna Nagar",
  city: "Mathura",
  state: "Uttar Pradesh",
  pincode: "281001",
  phone: "+919058542504",
  displayPhone: "090585 42504",
  hours: "Open daily, closes 9:00 PM",
  closingTime: "9:00 PM",
  ownerName: "Bharat Bhai",
  googleMapsUrl: "https://maps.google.com/?q=Best+Chashma+Ghar+Opposite+Deep+Nursing+Home+Radha+Nagar+Krishna+Nagar+Mathura+Uttar+Pradesh+281001",
  googleMapsEmbedQuery: "Best Chashma Ghar, Opposite Deep Nursing Home, Radha Nagar, Krishna Nagar, Mathura"
};

export const SERVICES: ServiceItem[] = [
  {
    id: "in-store-shopping",
    title: "In-Store Shopping",
    shortDesc: "Experience personalized frame styling, precise eye power verification, and hand-pick your favorite styles with expert guidance.",
    details: [
      "Extensive variety of classic, rimless, and trendy acetate frames",
      "Trial room mirror stations and tailored face-fit consultations",
      "Dedicated assistance from Bharat Bhai and optical specialists"
    ],
    icon: "Store",
    badge: "Personalized Fitting",
    actionText: "Visit Our Store"
  },
  {
    id: "in-store-pickup",
    title: "In-Store Pickup",
    shortDesc: "Place your order for custom lenses or frame upgrades and pick up your ready eyewear quickly at our Krishna Nagar store.",
    details: [
      "Instant SMS/Call notification when your glasses are ready",
      "Complimentary final adjustments and nose-pad customization on pickup",
      "Express pickup counter for zero waiting time"
    ],
    icon: "ShoppingBag",
    badge: "Quick Turnaround",
    actionText: "Check Order Status"
  },
  {
    id: "home-delivery",
    title: "Home Delivery",
    shortDesc: "Enjoy secure, cushioned doorstep delivery of your prescription glasses and sunglasses across Mathura city.",
    details: [
      "Carefully packaged with microfiber cloth & hard protective case",
      "Timely doorstep dispatch right to your residence or workplace",
      "Hassle-free payment on delivery or via secure UPI"
    ],
    icon: "Truck",
    badge: "Across Mathura",
    actionText: "Order Delivery"
  }
];

export const WHY_CHOOSE_US: WhyChoosePoint[] = [
  {
    id: "prompt-service",
    title: "Prompt & On-Time Service",
    description: "We respect your time. Whether you need rapid lens replacement or newly fitted spectacles, our streamlined workshop ensures your glasses are ready right when promised.",
    icon: "Clock",
    highlightText: "Fast Turnaround"
  },
  {
    id: "personal-touch",
    title: "Personalized Care by Bharat Bhai",
    description: "Every customer receives warm, polite, and honest optical consultation. Bharat Bhai and our courteous team patiently help you choose the right design and lens index for your daily comfort.",
    icon: "HeartHandshake",
    highlightText: "Trusted Local Optician"
  },
  {
    id: "lens-quality",
    title: "High-Precision Optical Lenses",
    description: "We use certified, scratch-resistant, anti-reflective, and blue-cut filter lenses that deliver crystal-clear vision with minimal eye strain for screen users and drivers.",
    icon: "Sparkles",
    highlightText: "Certified Clarity"
  },
  {
    id: "budget-friendly",
    title: "Wide Variety at Honest Pricing",
    description: "From durable everyday spectacles for students and seniors to fashionable designer frames, we maintain transparent, budget-friendly prices without compromising on build quality.",
    icon: "Tag",
    highlightText: "Affordable Value"
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "review-1",
    name: "Dr. Alok Verma",
    location: "Krishna Nagar, Mathura",
    rating: 5,
    date: "Verified Google Customer",
    verified: true,
    tag: "On-Time Service & Quality",
    comment: "I required urgent progressive glasses before an out-of-town conference. Bharat Bhai handled my prescription with extreme care and delivered the finished frame well within the promised time. The optical clarity and fitting are flawless."
  },
  {
    id: "review-2",
    name: "Sneha Chaudhary",
    location: "Radha Nagar, Mathura",
    rating: 5,
    date: "Verified Google Customer",
    verified: true,
    tag: "Blue-Cut Lenses & Budget Friendly",
    comment: "As someone working long hours on laptops, the blue-cut lenses recommended here have significantly reduced my eye fatigue. The staff is polite, patient with multiple frame trials, and the pricing was much more reasonable than other big chain stores."
  },
  {
    id: "review-3",
    name: "Rajesh Agrawal",
    location: "Shankar Vihar, Mathura",
    rating: 5,
    date: "Verified Google Customer",
    verified: true,
    tag: "Doorstep Delivery & Great Frames",
    comment: "Ordered new spectacles for my father with home delivery in Mathura. The glasses arrived securely packaged with a premium protective case and microfiber cloth. The entire experience was smooth, courteous, and dependable."
  }
];

export const EYEWEAR_CATEGORIES: EyewearCategory[] = [
  {
    id: "computer-bluecut",
    title: "Blue-Cut & Computer Glasses",
    tagline: "Shield your eyes from digital screen fatigue",
    description: "Engineered with anti-reflective coating that blocks harmful blue light emitted from smartphones, monitors, and tablets.",
    features: ["Reduces screen glare & headaches", "Ultra-clear zero-distortion lenses", "Featherlight everyday frames"],
    popularFor: "IT professionals, students & gamers",
    badge: "Most Popular"
  },
  {
    id: "prescription-specs",
    title: "Single Vision & Reading Spectacles",
    tagline: "Pinpoint accuracy tailored to your vision prescription",
    description: "High-index thin lenses paired with sturdy, ergonomic frames crafted for crisp near and distance clarity.",
    features: ["Exact focal measurement", "Scratch-resistant hard coat", "Durable acetate & titanium frames"],
    popularFor: "Daily reading & distance correction",
    badge: "Essential"
  },
  {
    id: "progressive-bifocal",
    title: "Progressive & Multi-Focal Lenses",
    tagline: "Seamless transition between near, intermediate & distant views",
    description: "No visible line bifocals and advanced HD progressive designs for effortless reading, driving, and computer tasks.",
    features: ["Smooth corridor transitions", "Wide field of peripheral vision", "Custom tailored to pupillary distance"],
    popularFor: "Presbyopia & multi-distance vision",
    badge: "Advanced Tech"
  },
  {
    id: "polarized-sunglasses",
    title: "Polarized & UV Sunglasses",
    tagline: "Complete 100% UV400 protection with style",
    description: "Eliminates road and water glare during outdoor activities and sunny drives while looking sharp and refined.",
    features: ["UV400 full solar defense", "Anti-glare polarization", "Available in prescription sunglasses"],
    popularFor: "Driving, outdoor sports & fashion",
    badge: "Sun Protection"
  }
];
