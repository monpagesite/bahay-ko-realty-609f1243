// Bahay Ko Realty - Site Content and Data

export interface Property {
  id: string;
  title: string;
  location: string;
  price: string;
  beds: number;
  baths: number;
  area: string;
  badge?: string;
  imageUrl: string;
}

export interface Agent {
  id: string;
  name: string;
  title: string;
  experience: string;
  sales: string;
  rating: string;
  imageUrl: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  quote: string;
  imageUrl: string;
  propertyType: string;
}

export interface WhyPoint {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export const siteContent = {
  // Header
  header: {
    logo: "Bahay Ko Realty",
    phone: "02-5678-9012",
    phoneCTA: "Tawagan Kami",
    nav: [
      { label: "Mga Listing", href: "#listings" },
      { label: "Bakit Kami", href: "#why" },
      { label: "Mga Ahente", href: "#agents" },
      { label: "Testimonial", href: "#stories" }
    ]
  },

  // Hero Section
  hero: {
    badge: "Pinagkakatiwalaan ng mga pamilya simula 2015",
    headline: {
      before: "Hanapin ang inyong",
      emphasis: "dream home",
      after: "sa Luzon"
    },
    subtext: "Malinaw na proseso, mapagkakatiwalaang ahente — mula paghahanap hanggang susi sa kamay. Tulungan ka naming makahanap ng perpektong bahay, condo, o lupa.",
    primaryCTA: "Mag-book ng Libreng Konsultasyon →",
    secondaryCTA: "Tawagan: 02-5678-9012",
    trustBadge: "1,200+ masayang pamilya ang nakahanap na ng tahanan"
  },

  // Featured Listings Section
  listings: {
    overline: "Pinakabagong Listings",
    headline: "Mga Available na Properti",
    subtext: "Mga bahay, condo, at lupa sa buong Luzon — updated weekly",
    properties: [
      {
        id: "1",
        title: "3BR House and Lot, Timog Ave",
        location: "Quezon City, Metro Manila",
        price: "₱8,500,000",
        beds: 3,
        baths: 2,
        area: "120 sqm",
        badge: "Bagong listing",
        imageUrl: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1600&q=80"
      },
      {
        id: "2",
        title: "2BR Condo Unit, The Fort",
        location: "Bonifacio Global City, Taguig",
        price: "₱12,800,000",
        beds: 2,
        baths: 2,
        area: "85 sqm",
        badge: "Prime location",
        imageUrl: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=80"
      },
      {
        id: "3",
        title: "4BR House and Lot, BF Homes",
        location: "Parañaque, Metro Manila",
        price: "₱15,200,000",
        beds: 4,
        baths: 3,
        area: "250 sqm",
        badge: "Prime location",
        imageUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80"
      },
      {
        id: "4",
        title: "Residential Lot, Tagaytay",
        location: "Tagaytay City, Cavite",
        price: "₱4,500,000",
        beds: 0,
        baths: 0,
        area: "300 sqm",
        badge: "Investment opportunity",
        imageUrl: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=80"
      },
      {
        id: "5",
        title: "Studio Condo, Ortigas Center",
        location: "Pasig, Metro Manila",
        price: "₱3,800,000",
        beds: 1,
        baths: 1,
        area: "28 sqm",
        badge: "Bagong listing",
        imageUrl: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1600&q=80"
      },
      {
        id: "6",
        title: "3BR Townhouse, Marikina",
        location: "Marikina City, Metro Manila",
        price: "₱6,200,000",
        beds: 3,
        baths: 2,
        area: "110 sqm",
        badge: "Prime location",
        imageUrl: "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?auto=format&fit=crop&w=1600&q=80"
      }
    ] as Property[]
  },

  // Why Bahay Ko Section
  why: {
    overline: "Bakit Bahay Ko Realty",
    headline: "Pinagkakatiwalaan ng libu-libong pamilya",
    subtext: "Hindi lang benta — kasama ka namin sa bawat hakbang",
    points: [
      {
        id: "1",
        icon: "Shield",
        title: "Licensed at May Karanasan",
        description: "Lahat ng aming ahente ay may PRC license, average 8 taon sa industriya, at malalim na kaalaman sa Luzon market — walang bago, walang training."
      },
      {
        id: "2",
        icon: "FileText",
        title: "Walang Hidden Fees",
        description: "Transparent pricing simula umpisa. Binibigyan ka namin ng breakdown ng lahat ng gastos — documentation, taxes, transfer fees — bago ka mag-commit."
      },
      {
        id: "3",
        icon: "Home",
        title: "After-Sales Support",
        description: "Hindi kami nawawala pagkatapos ng turnover. Tumutulong pa rin kami sa utilities setup, repair contacts, homeowner's association — kayo pa rin kami kahit naka-move in na."
      }
    ] as WhyPoint[]
  },

  // Meet Agents Section
  agents: {
    overline: "Ang Aming Koponan",
    headline: "Mga Ahente na Maaasahan",
    subtext: "Licensed professionals na may malalim na kaalaman sa Metro Manila at Luzon properties",
    team: [
      {
        id: "1",
        name: "Maria Santos",
        title: "Senior Broker, QC & Manila Specialist",
        experience: "12 taon sa real estate",
        sales: "₱450M+ na nabentang properties",
        rating: "4.9/5 mula sa 180+ clients",
        imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "2",
        name: "Roberto Cruz",
        title: "Investment Properties Expert",
        experience: "10 taon sa real estate",
        sales: "₱380M+ na nabentang properties",
        rating: "4.8/5 mula sa 150+ clients",
        imageUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "3",
        name: "Angela Reyes",
        title: "Condo & High-Rise Specialist",
        experience: "8 taon sa real estate",
        sales: "₱320M+ na nabentang properties",
        rating: "4.9/5 mula sa 140+ clients",
        imageUrl: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "4",
        name: "Jose Mendoza",
        title: "Land & Development Consultant",
        experience: "15 taon sa real estate",
        sales: "₱520M+ na nabentang properties",
        rating: "5.0/5 mula sa 200+ clients",
        imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=800&q=80"
      }
    ] as Agent[]
  },

  // Success Stories Section
  stories: {
    overline: "Mga Kwento ng Tagumpay",
    headline: "Tunay na Pamilya, Tunay na Tahanan",
    testimonials: [
      {
        id: "1",
        name: "Carlos at Linda Fernandez",
        location: "3BR House, Quezon City",
        quote: "Nag-search kami ng almost 2 years sa ibang agents, puro pahirapan at hidden fees. Pagdating kay Maria ng Bahay Ko, 3 months lang naka-move in na kami. Tinulungan niya kami sa bank loan, paperwork, kahit sa pag-lipat ng utilities. Sobrang worth it. Highly recommended!",
        imageUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80",
        propertyType: "House and Lot"
      },
      {
        id: "2",
        name: "Jasmine Tan",
        location: "2BR Condo, BGC",
        quote: "First-time buyer ako, zero idea sa process. Si Angela ang nag-guide sa akin from start to finish — budget planning, unit viewing, bank financing, kahit interior tips binigay. Hindi ako na-pressure, lahat explained ng maayos. Now I'm a proud condo owner at 28!",
        imageUrl: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&w=1600&q=80",
        propertyType: "Condominium"
      }
    ] as Testimonial[]
  },

  // Mortgage Calculator Section
  calculator: {
    overline: "Planuhin ang Budget",
    headline: "Mortgage Calculator",
    subtext: "Estimate your monthly payments — free consultation kasama",
    labels: {
      propertyPrice: "Property Price (₱)",
      downPayment: "Down Payment (%)",
      loanTerm: "Loan Term (years)",
      interestRate: "Interest Rate (%)",
      monthlyPayment: "Estimated Monthly Payment",
      totalInterest: "Total Interest",
      totalPayment: "Total Payment"
    },
    cta: "Kausapin ang ahente para sa detailed quote →",
    disclaimer: "Estimates lang ang mga numero. Actual rates depende sa bangko at credit profile."
  },

  // Contact Section
  contact: {
    overline: "Mag-usap Tayo",
    headline: "Handa na Bang Makahanap ng Tahanan?",
    subtext: "Book a free consultation — walang commitment, walang pressure. Tulungan ka naming i-navigate ang buong proseso.",
    office: {
      title: "Office Hours",
      schedule: "Lunes–Sabado, 9:00 AM – 7:00 PM",
      note: "Walk-ins welcome, pero mas maganda kung may appointment"
    },
    phone: {
      title: "Tawagan Kami",
      number: "02-5678-9012",
      mobile: "+63 917 123 4567"
    },
    cta: "Mag-book ng Libreng Konsultasyon →",
    address: {
      title: "Visit Our Office",
      line1: "Unit 2F, Skyline Building",
      line2: "Quezon Avenue, Quezon City",
      line3: "Metro Manila"
    }
  },

  // Footer
  footer: {
    tagline: "Ang tapat mong kasosyo sa paghahanap ng tahanan",
    phone: "02-5678-9012",
    email: "hello@bahayko.ph",
    address: "Unit 2F, Skyline Building, Quezon Avenue, QC",
    quickLinks: [
      { label: "Mga Listing", href: "#listings" },
      { label: "Bakit Kami", href: "#why" },
      { label: "Mga Ahente", href: "#agents" },
      { label: "Testimonial", href: "#stories" },
      { label: "Calculator", href: "#calculator" }
    ],
    legalLinks: [
      { label: "Privacy Policy", href: "#privacy" },
      { label: "Terms of Service", href: "#terms" }
    ],
    copyright: "© 2024 Bahay Ko Realty. All rights reserved. PRC Licensed.",
    socialNote: "Licensed real estate service provider in the Philippines"
  }
};
