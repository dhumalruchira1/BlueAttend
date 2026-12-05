// Dr D Y Patil School of MCA — MCA I (SEM-I) DIV-B, Time Table A.Y. 2026-2027
// Source: departmental timetable sheet, WEF 19/10/2026.

export const timetableMeta = {
  school: 'Dr D Y Patil School of MCA, Lohegaon, Pune',
  course: 'MCA I (SEM-I) DIV-B',
  year: 'A.Y. 2026-2027',
  wef: '19/10/2026',
  coordinator: 'Prof. Dashrath Suryavanshi',
  floor: 'First floor',
};

export const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

export const subjects = {
  ADBMS: { short: 'ADBMS', name: 'Advanced DBMS', code: 'ADB503', faculty: 'Dr Devanand Chavan', tint: 'pink' },
  DSA: { short: 'DSA', name: 'Data Structure and Algorithms', code: 'DSA502', faculty: 'Prof. Kiran Suryawanshi', tint: 'orange' },
  PP: { short: 'PP', name: 'Python Programming', code: 'PPR501', faculty: 'Dr Hidayatulla Pirajade', tint: 'blue' },
  SEPA: { short: 'SEPA', name: 'Software Engineering & Project Management', code: 'SEPA503', faculty: 'Prof. Vaishali Shitawan', tint: 'green' },
  BS: { short: 'BS', name: 'Business Statistics', code: 'BST504', faculty: 'Prof. Sapna Chavan', tint: 'slate' },
  ELECTIVE: { short: 'Elective 1', name: 'Elective 1', code: '', faculty: '', tint: 'plain' },
  PRAC_PP: { short: 'Practical (PP)', name: 'Practical based on Python', code: 'PBP506', faculty: 'HP · VS · SW', tint: 'indigo' },
  PRAC_DSA: { short: 'Practical (DSA)', name: 'Practical based on DSA', code: 'PBP506', faculty: 'KS · DS · SC', tint: 'violet' },
  SOFT: { short: 'Soft Skill', name: 'Soft Skills - I', code: 'BSS507', faculty: 'Dr Santosh Deshmukh', tint: 'amber' },
  IKS: { short: 'IKS', name: 'IKS', code: 'IKS508', faculty: 'Prof. Shubham Wadpallwar', tint: 'teal' },
  MINI: { short: 'Mini Project', name: 'Mini Project', code: 'MP541', faculty: 'All Faculty', tint: 'sky' },
  PLACE: { short: 'Seminar / Placement', name: 'Seminar / Placement', code: '', faculty: '', tint: 'plain' },
};

// Each row is one period; `cells` maps Mon → Fri (null = free slot).
export const periods = [
  { time: '09:10 – 10:00', cells: ['ADBMS', 'DSA', 'PP', 'SEPA', 'SEPA'] },
  { time: '10:00 – 10:50', cells: ['ELECTIVE', 'ELECTIVE', 'ELECTIVE', 'ELECTIVE', 'PP'] },
  { time: '10:50 – 11:40', cells: ['SEPA', 'BS', 'SEPA', 'PP', 'ADBMS'] },
  { time: '11:40 – 12:30', cells: ['DSA', 'BS', 'DSA', 'PRAC_PP', 'PRAC_DSA'] },
  { time: '12:30 – 01:30', lunch: true },
  { time: '01:30 – 02:20', cells: ['PP', 'PRAC_DSA', 'ADBMS', 'SOFT', 'MINI'] },
  { time: '02:20 – 03:10', cells: ['BS', null, 'PRAC_PP', 'DSA', 'PLACE'] },
  { time: '03:10 – 04:00', cells: ['BS', 'IKS', null, 'ADBMS', null] },
];

// Faculty / subject code key printed below the sheet.
export const reference = [
  { key: 'HP', faculty: 'Dr Hidayatulla Pirajade', subject: 'Python Programming', code: 'PPR501', tint: 'blue' },
  { key: 'KS', faculty: 'Prof. Kiran Suryawanshi', subject: 'Data Structure and Algorithms', code: 'DSA502', tint: 'orange' },
  { key: 'DC', faculty: 'Dr Devanand Chavan', subject: 'Advanced DBMS', code: 'ADB503', tint: 'pink' },
  { key: 'SC', faculty: 'Prof. Sapna Chavan', subject: 'Business Statistics', code: 'BST504', tint: 'slate' },
  { key: 'AS', faculty: 'Prof. Vaishali Shitawan', subject: 'Software Engineering and Project Management', code: 'SEPA503', tint: 'green' },
  { key: 'SW', faculty: 'Prof. Shubham Wadpallwar', subject: 'Fundamentals of Cloud Computing', code: 'FCC510', tint: 'teal' },
  { key: 'SNC', faculty: 'Prof. Swati Chavan', subject: 'Web Development', code: 'WDF511', tint: 'sky' },
  { key: 'DS', faculty: 'Prof. Dashrath Suryavanshi', subject: 'Fundamental of Data Science', code: 'FDS512', tint: 'violet' },
  { key: 'SD', faculty: 'Dr Santosh Deshmukh', subject: 'Introduction to Cyber Security', code: 'ICE513', tint: 'amber' },
  { key: 'HP, VS, SW', faculty: '—', subject: 'Practical based on Python', code: 'PBP506', tint: 'indigo' },
  { key: 'KS, DS, SC', faculty: '—', subject: 'Practical based on DSA', code: 'PBP506', tint: 'violet' },
  { key: '—', faculty: 'All Faculty', subject: 'Mini Project', code: 'MP541', tint: 'sky' },
  { key: 'SD', faculty: 'Dr Santosh Deshmukh', subject: 'Soft Skills - I', code: 'BSS507', tint: 'amber' },
  { key: 'SW', faculty: 'Prof. Shubham Wadpallwar', subject: 'IKS', code: 'IKS508', tint: 'teal' },
];
