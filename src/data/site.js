export const site = { name: 'Prasad Kundekar', initials: 'PK.', title: 'Software Engineer & AI Developer', location: 'Pune, India' }
// null = hidden everywhere
export const links = {
  email: 'mailto:prasadkundekar292@gmail.com',
  github: 'https://github.com/prasadkundekar',
  linkedin: 'https://www.linkedin.com/in/prasad-kundekar-726999318/',
  resume: null,
}
export const contactLabels = {
  email: 'Email',
  github: 'GitHub',
  linkedin: 'LinkedIn',
  resume: 'Resume',
}
export const contactMeta = {
  email: { label: 'Email', display: 'prasadkundekar292@gmail.com', external: false },
  github: { label: 'GitHub', display: 'prasadkundekar', external: true },
  linkedin: { label: 'LinkedIn', display: 'in/prasad-kundekar', external: true },
  resume: { label: 'Resume', display: 'View PDF', external: true },
}
export const contactLinks = Object.entries(links)
  .filter(([, url]) => Boolean(url))
  .map(([key, href]) => ({ key, href, ...(contactMeta[key] ?? { label: key, display: href, external: true }) }))
export const about = {
  eyebrow: '02 / About',
  heading: 'Hi, I’m Prasad.',
  lead: 'I’m a software engineer and AI developer based in Pune, India.',
  paragraphs: [
    'I build web applications and AI tools, with an emphasis on clear interfaces and reliable behavior across the frontend and backend.',
    'I study computer engineering at VIIT Pune. My projects explore task management, document Q&A with source citations, and map-based accommodation search.',
  ],
  atAGlance: [
    { label: 'Based in', value: 'Pune, India' },
    { label: 'Studying', value: 'Computer Engineering · VIIT Pune' },
    { label: 'Focus', value: 'Web applications and document AI' },
  ],
}
export const education = [
  {
    period: '2023–2027',
    degree: 'B.Tech Computer Engineering',
    institution: 'Vishwakarma Institute of Information Technology (VIIT), Pune',
    detail: 'CGPA: 8.16 / 10',
  },
]
export const achievements = [
  {
    type: 'Copyright Registration',
    title: 'Hostel Finder Website Application',
    issuer: 'Copyright Office, Government of India · Copyright Act, 1957',
    meta: 'Certificate No. LD-20250168058 · Registered July 2025',
  },
  {
    type: 'Research Publication',
    title: 'AI-based banana ripeness detection',
    issuer: 'Co-authored research paper · Accepted at INCIP 2026',
    meta: 'INCIP 2026',
  },
]
export const experience = [
  {
    organisation: 'Centre for Development of Advanced Computing (C-DAC)',
    department: 'MTG, C-DAC Pune',
    type: 'Internship',
    role: null,
    location: 'Pune, Maharashtra, India',
    mode: 'Remote',
    dates: '21 September 2026 – 20 January 2027',
    summary: 'Associated with patent intelligence and document-processing systems.',
    projects: [
      { name: 'IP Bodh', status: 'Completed' },
      { name: 'IPR Harness', status: 'In progress' },
    ],
    contributions: [],
  },
]
export const certifications = [
  { name: 'IBM Full Stack Software Developer Professional Certificate', issuer: 'Coursera', date: null, url: null },
  { name: 'CCNA: Introduction to Networks', issuer: 'Cisco', date: null, url: null },
  { name: 'Data Analytics for Lean Six Sigma', issuer: 'University of Amsterdam, Coursera', date: null, url: null },
]
export const skills = {
  Languages: ['Java', 'Python', 'JavaScript', 'SQL', 'PHP'],
  Frontend: ['React', 'Next.js', 'Tailwind CSS', 'HTML5', 'CSS3', 'Leaflet'],
  Backend: ['Spring Boot', 'Node.js', 'Express', 'FastAPI', 'NestJS', 'REST APIs', 'WebSockets'],
  Databases: ['MongoDB', 'PostgreSQL', 'pgvector', 'MySQL', 'MongoDB Atlas'],
  'AI / ML': ['LangChain', 'LangGraph', 'RAG', 'ChromaDB', 'HuggingFace', 'Scikit-Learn'],
  Tools: ['Git', 'GitHub', 'Docker', 'Maven', 'JDBC', 'Postman', 'AWS'],
  'Core CS': ['DSA', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks'],
}
export const primarySkills = ['Java', 'Python', 'JavaScript']
export const nav = [
  { id: 'home', label: 'Home' }, { id: 'work', label: 'Work' }, { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience', show: experience.length > 0 },
  { id: 'contact', label: 'Contact', show: contactLinks.length > 0 },
].filter((item) => item.show !== false)
