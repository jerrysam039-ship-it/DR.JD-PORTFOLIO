export interface InternationalEngagement {
  country: string;
  region: string;
  date: string;
  title: string;
  description: string;
}

export interface ConferenceItem {
  date: string;
  title: string;
  venue: string;
}

export interface ChiefGuestEvent {
  date: string;
  role: string;
  title: string;
  venue: string;
}

export const internationalEngagements: InternationalEngagement[] = [
  {
    country: 'Malaysia',
    region: 'Asia',
    date: '6–9 October 2026',
    title: 'IC-CREATE 2026, Kajang, Selangor',
    description:
      'Resource Person & Paper Presenter. International Conference on Creative Arts, Science, Engineering & Technology, hosted by Mahendra Educational Institutions with UNITEN, Malaysia.',
  },
  {
    country: 'Nepal',
    region: 'South Asia',
    date: '2026',
    title: 'International Conference, Nepal',
    description: 'Participated in an international academic conference.',
  },
  {
    country: 'Colombia',
    region: 'South America',
    date: '30 June – 3 July 2025',
    title: 'Jesuits Higher Education Assembly 2025',
    description: 'Pontificia Universidad Javeriana, Bogotá.',
  },
  {
    country: 'France',
    region: 'Europe',
    date: 'International Exposure',
    title: 'Rennes & Paris',
    description: 'International academic engagement and institutional exposure.',
  },
];

export const conferences: ConferenceItem[] = [
  {
    date: 'Oct 2026',
    title: 'IC-CREATE 2026, "Converting AI Readiness into Entrepreneurial Innovation in Small Enterprises"',
    venue: 'Kajang, Selangor, Malaysia',
  },
  {
    date: '2026',
    title: 'International Conference',
    venue: 'Nepal',
  },
  {
    date: '26–28 Jan 2026',
    title: 'JHEASA Annual Conference 2026, "Re-imagining the Identity and Mission of Jesuit Higher Education in Today\'s Context of South Asia"',
    venue: "St. Xavier's College, Mumbai at Vinayalaya",
  },
  {
    date: '30 Jun–3 Jul 2025',
    title: 'Jesuits Higher Education Assembly 2025',
    venue: 'Pontificia Universidad Javeriana, Bogotá Campus, Colombia',
  },
  {
    date: '20–21 Feb 2025',
    title: 'RHEES-25, "Re-Envisioning Higher Education in India: Excellence, Equity and Sustainability"',
    venue: 'Loyola College, Chennai',
  },
  {
    date: '25–28 Jan 2025',
    title: 'JHEASA, "Reimagining and Restructuring Jesuit Higher Education in South Asia"',
    venue: "St. Xavier's College (Autonomous), Ranchi, Jharkhand",
  },
  {
    date: '2019',
    title: 'International Conference, "Indian Stock Market and its Growth: An Overview"',
    venue: 'IIMT College, Bangalore',
  },
  {
    date: '2019',
    title: 'National Seminar on Globalization, Innovations in Technology and Consumer Protection',
    venue: 'Two papers presented',
  },
  {
    date: '2017',
    title: 'International Seminar on Management, Education and Entrepreneurship in the Globalized Business Environment; International Symposium on Business Intelligence in the Modern Era',
    venue: 'International Academic Forums',
  },
  {
    date: '2013',
    title: 'National Conference on Green Marketing: Role, New Hopes and Challenges',
    venue: 'Loyola College',
  },
  {
    date: '2011',
    title: 'International Conference on EDP Education',
    venue: 'Mahendra Engineering College',
  },
  {
    date: '2010',
    title: 'All India Accounting Association International Conference',
    venue: 'Kerala University',
  },
  {
    date: '2006–2026',
    title: 'Forums across themes of marketing, HRM, finance, fisheries economics, rural development, entrepreneurship and higher education',
    venue: '40+ paper presentations in total',
  },
];

export const chiefGuestAndResourcePerson: ChiefGuestEvent[] = [
  {
    date: '1 August 2026',
    role: 'Chief Guest',
    title: 'Tamil Nadu AICUF State Council Inauguration, "When Students Rise, From Awareness to Action"',
    venue: 'Loyola College of Arts and Science, Mettala',
  },
  {
    date: '9 March 2026',
    role: 'Chief Guest',
    title: 'International Women\'s Day Celebration, "Let Her Shine"',
    venue: 'Loyola College, Vettavalam',
  },
  {
    date: '2 September 2026',
    role: 'Seminar',
    title: '"Engineering Your Future: A Strategic Approach to Startups and Entrepreneurship"',
    venue: 'Annapoorana Engineering College, Salem',
  },
  {
    date: '20 July 2026',
    role: 'Guest Lecture',
    title: '"Rural Entrepreneurship in India"',
    venue: 'Pavai Arts and Science College for Women, Anaipalayam, Namakkal',
  },
  {
    date: '23 August 2023',
    role: 'Resource Person',
    title: '"Startup with Minimum Viable Products"',
    venue: 'Mahendra Arts and Science College',
  },
  {
    date: '7 November 2022',
    role: 'Online Webinar',
    title: '"Guerilla Marketing"',
    venue: 'Sree Saraswathi Thiagarajan College, Pollachi',
  },
  {
    date: '28 January 2022',
    role: 'Online Webinar',
    title: '"Entrepreneurship Skill, Attitude and Behavior Development"',
    venue: 'Salem College of Engineering and Technology',
  },
  {
    date: '24 January 2022',
    role: 'National Girl Child Day Webinar',
    title: '"Education is the Key from Darkness to Light"',
    venue: 'Mahendra Institute of Engineering and Technology',
  },
  {
    date: '28 August 2018',
    role: 'Resource Person',
    title: 'International Conference on Marketing Challenges in the 21st Century',
    venue: 'NKR Government Arts and Science College',
  },
];
