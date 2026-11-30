export interface StatItem {
  value: number;
  suffix?: string;
  label: string;
}

export interface SummarySegment {
  text: string;
  highlight?: boolean;
}

export interface SocialLinkItem {
  key: 'scholar' | 'linkedin' | 'orcid';
  label: string;
  url: string;
}

export const profile = {
  name: 'Dr. J. Josephine Daisy',
  monogram: 'JD',
  credentials: 'Ph.D · MBA · M.Phil. · M.Com.',
  title: 'Principal, Loyola College of Arts and Science, Mettala',
  // Note: CV page 2 lists Rasipuram for one institutional reference; per portfolio decision,
  // Namakkal District is used here and exact CV district labels are preserved in the timeline.
  location: 'Namakkal District, Tamil Nadu, India',
  portraitUrl: `${import.meta.env.BASE_URL}Daisy.png`,
  portraitAlt: 'Portrait of Dr. J. Josephine Daisy, Principal of Loyola College of Arts and Science, Mettala',
  cvUrl: `${import.meta.env.BASE_URL}Dr_J_Josephine_Daisy_CV_Updated.pdf`,
  summarySegments: [
    { text: 'Dr. J. Josephine Daisy is an accomplished academic leader with ' },
    { text: '25 years of experience in higher education', highlight: true },
    { text: ', currently serving as ' },
    { text: 'Principal of Loyola College of Arts and Science, Mettala', highlight: true },
    { text: '. Her specializations span ' },
    { text: 'Marketing Management', highlight: true },
    { text: ' and ' },
    { text: 'Human Resource Management', highlight: true },
    { text: ', complemented by doctoral supervision, curriculum development, institutional administration and a research record of ' },
    { text: '41 publications, 40+ conference papers and an authored book', highlight: true },
    { text: '. She is regularly invited as Chief Guest and Resource Person, and her engagements now extend across ' },
    { text: 'Asia, Europe and South America', highlight: true },
    { text: ' — most recently as Resource Person at IC-CREATE 2026 in Malaysia and at an international conference in Nepal.' },
  ] satisfies SummarySegment[],
  stats: [
    { value: 25, label: 'Years in higher education' },
    { value: 41, label: 'Publications' },
    { value: 40, suffix: '+', label: 'Conference papers' },
    { value: 4, label: 'Countries abroad' },
    { value: 2, label: 'Ph.D. scholars guided' },
    { value: 15, label: 'Years as paper setter & evaluator' },
  ] satisfies StatItem[],
  currentPosition: {
    period: '01 June 2024 – Present',
    role: 'Principal',
    institution: 'Loyola College of Arts and Science, Mettala, Namakkal (Dt), Tamil Nadu, India',
  },
  specializations: [
    'Marketing Management',
    'Human Resources Management',
    'Innovation & Entrepreneurship',
    'Institutional Leadership',
  ],
  languages: [
    { name: 'English', proficiency: 'Excellent' },
    { name: 'Tamil', proficiency: 'Excellent' },
  ],
  coreAttributes: [
    'Sharing experience and specialized knowledge with students through practical, applied teaching',
    'Serving as a mentor to the student community and guiding the application of knowledge',
    'Upholding honesty and integrity in the profession',
    'Bringing high motivation, energy and willingness to take on responsibility',
    'Resourceful, approachable and flexible; comfortable working in multicultural environments',
  ],
  contact: {
    heading: "Let's connect.",
    subtext: 'Open to guest lectures, conference keynotes, research collaboration, and academic partnerships.',
    email: 'josephine.daisy3@gmail.com',
    // Stored for record completeness; intentionally not rendered publicly in the UI.
    phone: '+91 94434 13872',
    institution: 'Principal, Loyola College of Arts and Science, Mettala, Namakkal District, Tamil Nadu, India',
    scholar: 'https://scholar.google.com/citations?user=f-5lcbcAAAAJ&hl=en',
    linkedin: 'https://in.linkedin.com/in/josephine-daisy-72b990230',
    orcid: 'https://orcid.org/0009-0006-8704-981X',
    socialLinks: [
      {
        key: 'scholar',
        label: 'Google Scholar',
        url: 'https://scholar.google.com/citations?user=f-5lcbcAAAAJ&hl=en',
      },
      {
        key: 'linkedin',
        label: 'LinkedIn',
        url: 'https://in.linkedin.com/in/josephine-daisy-72b990230',
      },
      {
        key: 'orcid',
        label: 'ORCID',
        url: 'https://orcid.org/0009-0006-8704-981X',
      },
    ] satisfies SocialLinkItem[],
  },
};
