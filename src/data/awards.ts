export interface RecognitionCard {
  category: 'Award' | 'Ambassadorship' | 'Training & Certification';
  title: string;
  organization: string;
  detail?: string;
}

export const recognitionCards: RecognitionCard[] = [
  {
    category: 'Award',
    title: 'Legacy in Higher Education Leadership Award (2025)',
    organization: 'Society for Technocracy Engineering Professionals',
  },
  {
    category: 'Award',
    title: 'Institutional Women Leader Award',
    organization: 'Bestow Edutrex International',
  },
  {
    category: 'Ambassadorship',
    title: 'International Educational Ambassador',
    organization: 'Bestow Edutrex International',
  },
  {
    category: 'Ambassadorship',
    title: 'Entrepreneurship Ambassador',
    organization: "Institution's Innovation Council (IIC)",
  },
  {
    category: 'Ambassadorship',
    title: 'Ambassador, Innovation and Entrepreneurship under NEP',
    organization: 'National Education Policy Initiative',
  },
  {
    category: 'Ambassadorship',
    title: 'Innovation Ambassador Training (Advanced Level)',
    organization: "Institution's Innovation Council (IIC)",
  },
  {
    category: 'Training & Certification',
    title: 'One-month Entrepreneurial Development training',
    organization: "MHRD Institution's Innovation Council Ambassador Programme",
  },
  {
    category: 'Training & Certification',
    title: 'Certificate Course on Digital Teaching Techniques',
    organization: 'R Systems Women Educators Empowerment Programme',
    detail: '2–20 February 2023',
  },
  {
    category: 'Training & Certification',
    title: 'Building Human Capital for a Trillion-Dollar Digital Economy',
    organization: 'ICT Coimbatore',
    detail: '7 September 2023',
  },
];

export const memberships: string[] = [
  'Life Member, All India Accounting Association',
  'Life Member, Global Association of Commerce and Management',
  'Member, Indian Academic Researchers Association',
  'Senate Member, Periyar University (2017–2020)',
  'Higher Education Member, Chennai Province (2024 – present)',
];
