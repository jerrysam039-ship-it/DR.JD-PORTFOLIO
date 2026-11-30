export interface VentureItem {
  name: string;
  short: string;
  role: string;
  logo: string;
  url: string;
  category: string;
  tagline: string;
  description: string;
  highlights: string[];
  cta: string;
}

export const ventures: VentureItem[] = [
  {
    name: 'Annu Educational Trust',
    short: 'AET',
    // Note: Role ("Founder & Managing Director") should be confirmed against the CV; CV lists "Founder, Annu Educational Trust".
    role: 'Founder & Managing Director',
    logo: 'logos/aet-logo.png',
    url: 'https://www.aetsalem.org/',
    category: 'Education',
    tagline: 'Online Courses & Certificates · Salem, Tamil Nadu',
    description:
      'An education trust in Salem, Tamil Nadu, offering certified online courses, live classes, and certificates. It also runs the AET 2026 Awards, which honour educators across India through ten award categories, with applications, fee details, and an applicant verification portal.',
    highlights: [
      'Certified online courses',
      'Live classes',
      'AET 2026 Awards (10 categories)',
      'Applicant verification portal',
    ],
    cta: 'Visit AET',
  },
  {
    name: 'Annu Domain Exports',
    short: 'ADE',
    // Note: Role ("Founder") should be confirmed against the CV; CV lists "Founder, Annu Domain Exports".
    role: 'Founder',
    logo: 'logos/annudomain-logo.png',
    url: 'https://www.annudomain.online/',
    category: 'E-Commerce',
    tagline: 'Premium Groceries Delivered',
    description:
      'An online premium grocery marketplace delivering fresh produce, pantry staples, and everyday essentials to the doorstep. Shoppers get free delivery on orders above ₹499, secure payments, and a 7-day return policy.',
    highlights: [
      'Fresh produce & premium pantry',
      'Free delivery on ₹499+',
      'Secure payments',
      '7-day returns',
    ],
    cta: 'Visit Annu Domain',
  },
];
