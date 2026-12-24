/**
 * Everything a client would change lives in this one file.
 * To re-skin this demo for a real clinic: edit the values below,
 * swap the photos in /public/images, and adjust the colors in globals.css.
 */

export type Service = {
  name: string;
  description: string;
  startsAt: number; // in pesos
  duration: string;
};

export type Dentist = {
  name: string;
  title: string;
  specialty: string;
  years: number;
  schedule: string;
  bio: string;
  photo: string; // path in /public, e.g. "/images/dr-santos.webp". Empty = placeholder
};

export type Review = {
  name: string;
  rating: number;
  date: string;
  text: string;
  source: "Google" | "Facebook";
};

export const site = {
  name: "Healthy Smiles",
  fullName: "Healthy Smiles Dental Clinic",
  tagline: "Gentle, modern dental care for the whole family in Davao City.",
  isDemo: true, // shows the "Demo site" ribbon and "Sample reviews" labels
  // Agency credit in the demo ribbon and footer. Set url once the Simmerly Web site is live.
  agency: { name: "Simmerly Web", url: "https://simmerlyweb.vercel.app" },

  contact: {
    phone: "0912 345 6789",
    phoneHref: "tel:+639123456789",
    email: "hello@healthysmiles.ph",
    messenger: "https://m.me/healthysmilesdemo", // replace with the clinic's page username
    facebook: "https://facebook.com/healthysmilesdemo",
    instagram: "https://instagram.com/healthysmilesdemo",
    address: "2F Example Building, J.P. Laurel Ave, Bajada, Davao City",
    landmark: "Across the street from the big mall, beside the pharmacy",
    mapEmbed:
      "https://www.google.com/maps?q=J.P.+Laurel+Ave,+Bajada,+Davao+City&output=embed",
    googleReviewsUrl: "https://www.google.com/maps",
  },

  hours: [
    { days: "Monday – Friday", time: "9:00 AM – 6:00 PM" },
    { days: "Saturday", time: "9:00 AM – 3:00 PM" },
    { days: "Sunday", time: "By appointment" },
  ],

  hmos: ["Maxicare", "Intellicare", "MediCard", "PhilCare", "Cocolife"],

  images: {
    hero: "/images/clinic-interior.webp",
    about: "/images/team-group.webp",
    gallery: ["/images/treatment-room.webp", "/images/xray.webp", "/images/instruments.webp", "/images/waiting-room.webp"], // equipment and clinic photos
  },

  stats: [
    { value: "10+", label: "Years in Davao" },
    { value: "8,000+", label: "Happy patients" },
    { value: "3", label: "Licensed dentists" },
  ],

  services: [
    {
      name: "Cleaning & Oral Prophylaxis",
      description: "Removes plaque and tartar, polishes teeth and checks your gums.",
      startsAt: 800,
      duration: "30–45 min",
    },
    {
      name: "Tooth Fillings",
      description: "Tooth-colored composite fillings that blend with your natural teeth.",
      startsAt: 1000,
      duration: "30–60 min",
    },
    {
      name: "Tooth Extraction",
      description: "Simple and surgical extractions, including wisdom teeth, done gently.",
      startsAt: 1000,
      duration: "30–60 min",
    },
    {
      name: "Braces & Orthodontics",
      description: "Metal, ceramic and self-ligating braces with flexible monthly plans.",
      startsAt: 35000,
      duration: "12–24 months",
    },
    {
      name: "Teeth Whitening",
      description: "In-clinic whitening for a noticeably brighter smile in one visit.",
      startsAt: 8000,
      duration: "60–90 min",
    },
    {
      name: "Root Canal Treatment",
      description: "Saves an infected tooth and relieves pain, with modern rotary tools.",
      startsAt: 6000,
      duration: "1–3 visits",
    },
    {
      name: "Dentures",
      description: "Partial and complete dentures, fitted for comfort and a natural look.",
      startsAt: 5000,
      duration: "2–4 visits",
    },
    {
      name: "Kids' Dentistry",
      description: "Friendly first check-ups, fluoride and sealants for little smiles.",
      startsAt: 600,
      duration: "20–30 min",
    },
  ] satisfies Service[],

  dentists: [
    {
      name: "Dr. Maria Santos",
      title: "DMD",
      specialty: "General & Cosmetic Dentistry",
      years: 12,
      schedule: "Mon, Wed, Fri",
      bio: "Founder of Healthy Smiles. Known for her gentle hands and patience with nervous patients.",
      photo: "/images/dr-santos.webp",
    },
    {
      name: "Dr. Paolo Reyes",
      title: "DMD",
      specialty: "Orthodontics",
      years: 8,
      schedule: "Tue, Thu, Sat",
      bio: "Handles braces and aligners. Has straightened smiles for hundreds of Davao teens and adults.",
      photo: "/images/dr-reyes.webp",
    },
    {
      name: "Dr. Angelo Cruz",
      title: "DMD",
      specialty: "Pediatric Dentistry",
      years: 6,
      schedule: "Mon – Sat",
      bio: "Makes dental visits fun for kids, so they grow up without a fear of the dentist.",
      photo: "/images/dr-cruz.webp",
    },
  ] satisfies Dentist[],

  // On a real client's site, use ONLY genuine reviews copied from their
  // Google/Facebook pages. These are placeholders for the demo.
  reviews: [
    {
      name: "Jessa M.",
      rating: 5,
      date: "November 2026",
      text: "I used to be scared of dentists but Dr. Santos was so gentle. The clinic is super clean and they explained everything before starting.",
      source: "Google",
    },
    {
      name: "Mark A.",
      rating: 5,
      date: "October 2026",
      text: "Got my braces here. Monthly adjustments are quick and the staff always remind me of my schedule through Messenger.",
      source: "Facebook",
    },
    {
      name: "Rhea L.",
      rating: 5,
      date: "October 2026",
      text: "Brought my 5-year-old for her first check-up. Dr. Cruz made it fun and now my daughter actually wants to go back!",
      source: "Google",
    },
    {
      name: "Carlo D.",
      rating: 4,
      date: "September 2026",
      text: "Clear prices, no surprise charges, and they accept my HMO. Waiting time was a bit long on a Saturday but worth it.",
      source: "Google",
    },
    {
      name: "Patricia G.",
      rating: 5,
      date: "August 2026",
      text: "Had my wisdom tooth extracted with almost no pain. Their aftercare instructions were really clear too.",
      source: "Facebook",
    },
    {
      name: "Jun R.",
      rating: 5,
      date: "July 2026",
      text: "Whitening results were amazing for my wedding photos. Easy booking through their website.",
      source: "Google",
    },
  ] satisfies Review[],

  faqs: [
    {
      q: "Does it hurt?",
      a: "We use local anesthesia for any procedure that could be uncomfortable, and we check in with you throughout.",
    },
    {
      q: "Do you accept HMOs?",
      a: "Yes. We accept the HMOs listed on this site. Bring your HMO card and a valid ID on your visit.",
    },
    {
      q: "How do I pay?",
      a: "Cash, GCash, Maya and major debit or credit cards. Braces can be paid in monthly installments.",
    },
    {
      q: "Do you treat kids?",
      a: "Yes. Dr. Cruz specializes in children's dentistry. We recommend a first visit by age 2 or 3.",
    },
  ],
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/team", label: "Our Team" },
  { href: "/about", label: "About" },
  { href: "/reviews", label: "Reviews" },
];

export const peso = (n: number) => "₱" + n.toLocaleString("en-PH");
