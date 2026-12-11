export const PROFILE = {
  name: 'Basanta Duwal',
  role: 'Undergraduate Student · Web Developer',
  location: 'Kamalbinayak, Bhaktapur',
  email: 'basantaduwal10@gmail.com',
  phone: '+977 9767234983',
  whatsappUrl: 'https://wa.me/9779767234983',
  githubUrl: 'https://github.com/basantaduwal',
  githubDisplay: 'github.com/basantaduwal',
  linkedinUrl: 'https://www.linkedin.com/in/basantaduwal',
  linkedinDisplay: 'linkedin.com/in/basantaduwal',
  cvUrl: '/assets/cv/Basanta_Duwal_Junior_Developer_CV.pdf',
  summary:
    'BSc (Hons) Information Technology student with hands-on experience in web development and a strong interest in building user-friendly digital solutions. Experienced in developing responsive web applications using HTML, CSS, JavaScript, React.js, Next.js, Node.js, and Express.js. Strong problem-solving skills with a willingness to learn new technologies and gain practical experience in software development.',
};

export const PROJECTS = [
  {
    id: 'mini-daraz',
    index: '01',
    title: 'Mini Daraz',
    subtitle: 'E-Commerce Web Application',
    category: 'Full-Stack',
    featured: true,
    year: '2025 – 2026',
    role: 'Full-Stack Developer',
    summary:
      'A full-stack e-commerce web application inspired by online shopping platforms, complete with persistent MongoDB storage, RESTful APIs, and dedicated user and admin workflows.',
    overview:
      'Mini Daraz models a complete multi-role marketplace experience from storefront browsing and cart management to back-office product administration. Built on the MERN stack, it cleanly separates customer-facing shopping flows from protected administrative controls.',
    highlights: [
      'Developed a full-stack e-commerce web application inspired by online shopping platforms.',
      'Integrated MongoDB for persistent storage and developed RESTful APIs using Node.js and Express.js.',
      'Created separate user and admin functionality for managing products and the shopping experience.',
      'Deployed the frontend and backend using Vercel and Render.',
    ],
    architecture: [
      {
        label: 'Client Storefront',
        detail:
          'Component-driven React.js UI handling catalog browsing, search filtering, cart state, and role-aware views.',
      },
      {
        label: 'API Layer',
        detail:
          'Express.js REST endpoints running on Node.js with structured routes for authentication, products, and orders.',
      },
      {
        label: 'Persistence & Hosting',
        detail:
          'MongoDB document collections for users, inventory, and orders, deployed across Vercel (frontend) and Render (API).',
      },
    ],
    challenges:
      'Coordinating separate deployment origins between Vercel and Render while keeping admin inventory updates reflected immediately in the storefront required clean REST response contracts and consistent CORS/environment configuration.',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Vercel & Render'],
    relatedSkills: ['React.js', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Git & GitHub', 'HTML5', 'CSS3'],
    liveUrl: 'https://mini-daraz-mern.vercel.app/',
    displayUrl: 'mini-daraz-mern.vercel.app',
  },
  {
    id: 'codelecta',
    index: '02',
    title: 'Codelecta',
    subtitle: 'Online Learning Platform',
    category: 'Frontend',
    year: '2025',
    role: 'Lead Frontend Developer',
    summary:
      'A responsive online learning platform engineered with accessible user interfaces, clean usability patterns, and modular reusable web components.',
    overview:
      'Codelecta focuses on clarity and readability for learners exploring technical coursework across desktop and mobile viewports. Every layout module is composed from reusable UI primitives designed for consistent spacing, keyboard accessibility, and fast scanning.',
    highlights: [
      'Led the development of a responsive online learning platform.',
      'Built user interfaces with a focus on accessibility, usability, and responsive design.',
      'Structured reusable web components to improve consistency across the platform.',
    ],
    architecture: [
      {
        label: 'Modular Components',
        detail:
          'Shared layout shells, navigation primitives, and reusable content cards built with React.js and JavaScript.',
      },
      {
        label: 'Accessible Markup',
        detail:
          'Semantic HTML5 landmarks, keyboard-reachable interactive controls, and clear typographic hierarchy.',
      },
      {
        label: 'Responsive CSS3',
        detail:
          'Fluid grids and breakpoint-aware spacing tailored for seamless reading on phones, tablets, and desktops.',
      },
    ],
    challenges:
      'Balancing dense educational content with low visual fatigue meant establishing strict component spacing, accessible contrast ratios, and consistent reusable patterns across every page.',
    stack: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Accessibility', 'Component Design'],
    relatedSkills: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Figma', 'Git & GitHub', 'Documentation'],
    liveUrl: 'https://codelecta.vercel.app/',
    displayUrl: 'codelecta.vercel.app',
  },
  {
    id: 'gaming-library',
    index: '03',
    title: 'Gaming Library Management System',
    subtitle: 'Personal Collection Tracker',
    category: 'Frontend',
    year: '2025',
    role: 'Frontend Developer',
    summary:
      'A responsive web application for managing and organizing personal game collections with full CRUD operations and streamlined browsing.',
    overview:
      'Built to keep personal game backlogs organized without clutter, the Gaming Library Management System provides instant adding, editing, browsing, and removal workflows in a responsive single-page interface.',
    highlights: [
      'Developed a web application for managing and organizing personal game collections.',
      'Implemented CRUD functionality for adding, viewing, updating, and deleting games.',
      'Designed a responsive interface for efficient game browsing and collection management.',
    ],
    architecture: [
      {
        label: 'CRUD State Flows',
        detail:
          'Predictable React.js state transitions for creating, updating, filtering, and deleting collection entries.',
      },
      {
        label: 'Catalog Layout',
        detail:
          'Responsive card grid designed for fast visual scanning across varying screen widths.',
      },
      {
        label: 'Instant Feedback',
        detail:
          'Form validation and immediate UI updates keep collection edits snappy without full page reloads.',
      },
    ],
    challenges:
      'Keeping create/edit/delete forms fast to use on both mobile and desktop screens without cluttering the collection grid required streamlined modal/inline flows and clean state synchronization.',
    stack: ['React.js', 'JavaScript', 'CRUD Workflows', 'Responsive UI'],
    relatedSkills: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Git & GitHub'],
    liveUrl: 'https://gaminlib.vercel.app/',
    displayUrl: 'gaminlib.vercel.app',
  },
];

export const SKILL_GROUPS = [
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

export const EDUCATION = [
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
