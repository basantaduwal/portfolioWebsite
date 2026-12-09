export type ProjectCategory = 'Full-Stack' | 'Frontend';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  summary: string;
  highlights: string[];
  stack: string[];
  liveUrl: string;
  displayUrl: string;
  featured?: boolean;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  period: string;
  institution: string;
}

export const PROFILE = {
  name: 'Basanta Duwal',
  role: 'Undergraduate Student · Web Developer',
  location: 'Kamalbinayak, Bhaktapur',
  email: 'basantaduwal10@gmail.com',
  phone: '+977 9767234983',
  githubUrl: 'https://github.com/basantaduwal',
  githubDisplay: 'github.com/basantaduwal',
  linkedinUrl: 'https://www.linkedin.com/in/basantaduwal',
  linkedinDisplay: 'linkedin.com/in/basantaduwal',
  cvUrl: '/assets/aistudio/Basanta_Duwal_Junior_Developer_CV_fca93214.pdf',
  summary:
    'BSc (Hons) Information Technology student with hands-on experience in web development and a strong interest in building user-friendly digital solutions. Experienced in developing responsive web applications using HTML, CSS, JavaScript, React.js, Next.js, Node.js, and Express.js. Strong problem-solving skills with a willingness to learn new technologies and gain practical experience in software development.',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'mini-daraz',
    index: '01',
    title: 'Mini Daraz',
    subtitle: 'E-Commerce Web Application',
    category: 'Full-Stack',
    featured: true,
    summary:
      'A full-stack e-commerce web application inspired by online shopping platforms, complete with persistent MongoDB storage, RESTful APIs, and dedicated user and admin workflows.',
    highlights: [
      'Developed a full-stack e-commerce web application inspired by online shopping platforms.',
      'Integrated MongoDB for persistent storage and developed RESTful APIs using Node.js and Express.js.',
      'Created separate user and admin functionality for managing products and the shopping experience.',
      'Deployed the frontend and backend using Vercel and Render.',
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Vercel & Render'],
    liveUrl: 'https://mini-daraz-mern.vercel.app/',
    displayUrl: 'mini-daraz-mern.vercel.app',
  },
  {
    id: 'codelecta',
    index: '02',
    title: 'Codelecta',
    subtitle: 'Online Learning Platform',
    category: 'Frontend',
    summary:
      'A responsive online learning platform engineered with accessible user interfaces, clean usability patterns, and modular reusable web components.',
    highlights: [
      'Led the development of a responsive online learning platform.',
      'Built user interfaces with a focus on accessibility, usability, and responsive design.',
      'Structured reusable web components to improve consistency across the platform.',
    ],
    stack: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Accessibility', 'Component Design'],
    liveUrl: 'https://codelecta.vercel.app/',
    displayUrl: 'codelecta.vercel.app',
  },
  {
    id: 'gaming-library',
    index: '03',
    title: 'Gaming Library Management System',
    subtitle: 'Personal Collection Tracker',
    category: 'Frontend',
    summary:
      'A responsive web application for managing and organizing personal game collections with full CRUD operations and streamlined browsing.',
    highlights: [
      'Developed a web application for managing and organizing personal game collections.',
      'Implemented CRUD functionality for adding, viewing, updating, and deleting games.',
      'Designed a responsive interface for efficient game browsing and collection management.',
    ],
    stack: ['React.js', 'JavaScript', 'CRUD Workflows', 'Responsive UI'],
    liveUrl: 'https://gaminlib.vercel.app/',
    displayUrl: 'gaminlib.vercel.app',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['HTML5', 'CSS3', 'JavaScript', '.NET'],
  },
  {
    category: 'Frameworks & Libraries',
    items: ['React.js', 'Next.js', 'Node.js', 'Express.js'],
  },
  {
    category: 'Tools & Practices',
    items: ['Git & GitHub', 'Figma', 'REST APIs', 'MongoDB', 'Documentation'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'BSc (Hons) Information Technology',
    period: '2024 – Present',
    institution: 'Techspire College (Asia Pacific University of Technology & Innovation)',
  },
  {
    degree: '+2 in Computer Science',
    period: '2022 – 2024',
    institution: 'Khwopa Higher Secondary School',
  },
];
