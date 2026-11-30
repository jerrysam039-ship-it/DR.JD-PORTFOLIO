export interface CareerEntry {
  period: string;
  role: string;
  institution: string;
  current?: boolean;
}

export interface QualificationEntry {
  degree: string;
  field: string;
  institution: string;
  year: string;
}

export interface LeadershipItem {
  title: string;
  detail?: string;
  icon:
    | 'graduation-cap'
    | 'users'
    | 'book-open'
    | 'calendar'
    | 'clipboard-check'
    | 'file-pen'
    | 'award'
    | 'heart-handshake'
    | 'compass'
    | 'briefcase'
    | 'landmark'
    | 'shield-check';
}

export const careerTimeline: CareerEntry[] = [
  {
    period: '01.06.2024 – Present',
    role: 'Principal',
    institution: 'Loyola College of Arts and Science, Mettala, Namakkal (Dt)',
    current: true,
  },
  {
    period: '19.03.2022 – 30.05.2024',
    role: 'Controller of Examinations',
    institution: 'Mahendra Arts and Science College',
  },
  {
    period: 'Since December 2003',
    role: 'Assistant Professor & Head, Commerce (CA)',
    institution: 'Mahendra Arts and Science College, Kalipatti, Namakkal (Dt)',
  },
  {
    period: 'August 1999 – March 2002',
    role: 'Assistant Professor, Department of Humanities',
    institution: 'Mahendra Engineering College, Namakkal',
  },
];

export const qualifications: QualificationEntry[] = [
  {
    degree: 'Ph.D.',
    field: 'Commerce',
    institution: 'Periyar University, Salem / KKC College, Vellore',
    year: '2012',
  },
  {
    degree: 'MBA',
    field: 'Management',
    institution: 'Anna University / VMKV Engineering College',
    year: '2005',
  },
  {
    degree: 'M.Phil.',
    field: 'Commerce',
    institution: 'University of Madras / Loyola College, Chennai',
    year: '1999',
  },
  {
    degree: 'M.Com.',
    field: 'Commerce',
    institution: 'University of Madras / Salem Sowdeswari College',
    year: '1996',
  },
  {
    degree: 'B.Com.',
    field: 'Commerce',
    institution: 'University of Madras / Sri Saradha College, Salem',
    year: '1993',
  },
];

export const leadershipAndService: LeadershipItem[] = [
  { title: 'Ph.D. Supervisor', detail: '5 years, 2 scholars guided', icon: 'graduation-cap' },
  { title: 'Doctoral Committee Convener', detail: 'Periyar University', icon: 'users' },
  {
    title: 'Curriculum development',
    detail: 'Including for the School of Management, SRM University, Sikkim',
    icon: 'book-open',
  },
  { title: 'Time Table Committee Member', detail: '6 years', icon: 'calendar' },
  { title: 'Exam Cell Member', detail: '5 years', icon: 'clipboard-check' },
  {
    title: 'Question Paper Setter and Evaluator',
    detail: 'UG & PG theory and practical: 15 years',
    icon: 'file-pen',
  },
  { title: "Student's Association Coordinator", detail: '6 years', icon: 'award' },
  { title: "Women's Cell Coordinator", detail: '10 years', icon: 'heart-handshake' },
  {
    title: 'Class In-charge and Mentor',
    detail: 'Project guidance for M.Com., M.Phil. and MBA (Correspondence) students',
    icon: 'compass',
  },
  { title: 'Founder', detail: 'Annu Educational Trust & Annu Domain Exports', icon: 'briefcase' },
  { title: 'Senate Member', detail: 'Periyar University, 2017–2020', icon: 'landmark' },
  { title: 'Higher Education Member', detail: 'Chennai Province, 2024 – present', icon: 'shield-check' },
];

export const externalExaminations: string[] = [
  'External Examiner, M.Phil. · Bharathiar University',
  'External Examiner, M.Phil. · VMKV Arts College',
  'Examiner · KSR College of Arts and Science (Autonomous), Tiruchengode',
  'External Examiner, M.Phil. Viva-Voce (Commerce) · Periyar University, 30.01.2017',
  'Additional Chief Superintendent · Periyar University Theory Examinations, Jairam Arts and Science College, Salem, 11–21 November 2016',
];

export const coursesHandled = {
  managementFinanceCommerce: [
    'Engineering Economics and Management',
    'Financial Management',
    'Financial and Management Accounting',
    'Cost Accounting',
    'Management Accounting',
    'Production and Materials Management',
    'Materials Management',
    'Business Law',
    'Company Law',
    'Corporate Governance and Social Responsibility',
    'Industrial Engineering and Management',
  ],
  marketingHrLeadership: [
    'Business Communication',
    'Marketing Management',
    'Sales Management',
    'Human Resource Management',
    'Training and Development',
    'Principles of Management',
    'Organisational Behaviour',
  ],
};
