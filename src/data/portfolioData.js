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
    id: 'not-human',
    index: '01',
    title: 'notHuman',
    subtitle: 'Interactive Experimental Web Space',
    category: 'Frontend',
    featured: true,
    year: '2026',
    role: 'Creator & Frontend Developer',
    summary:
      'An experimental editorial web space ("Logic Wears a Suit. Emotion Still Blooms.") showcasing interactive builds, procedural SVG visual studies, and field notes with Lenis and GSAP ScrollTrigger choreography.',
    overview:
      'notHuman explores the tension between cold synthetic precision and raw organic life through scroll-driven cinematography and tactile micro-interactions. It opens with a pinned ScrollTrigger camera plunge over an ambient character video and flows through a filterable asymmetric specimen archive, a word-by-word scrubbed thesis manifesto, and a keyboard-navigable field notes reader.',
    highlights: [
      'Built a full-viewport hero featuring an ambient character video with poster fallback, masked serif headline reveals, and a pinned GSAP ScrollTrigger camera dive.',
      'Synchronized Lenis inertial scrolling directly to gsap.ticker and ScrollTrigger.update with 1:1 scrubbed transforms.',
      'Created a lightweight HTML5 Canvas field of drifting crimson, rose, and ivory dust particles paired with a GPU-composited cursor halo.',
      'Designed a filterable asymmetric bento archive with procedural SVG visual studies, animated detail modals, and a keyboard-navigable field notes reader (Esc, ←, →).',
      'Added full prefers-reduced-motion compliance across GSAP timelines, Motion springs, Lenis, video playback, and canvas effects.',
    ],
    architecture: [
      {
        label: 'Scroll & Motion Engine',
        detail:
          'Lenis smooth scrolling locked to GSAP ScrollTrigger for pinned hero sequencing, side-flowing bento card entrances, and word-by-word manifesto scrubbing.',
      },
      {
        label: 'Ambient Canvas Layer',
        detail:
          'Dedicated HTML5 Canvas particle loop and pointer-reactive glow built for smooth rendering behind editorial overlays.',
      },
      {
        label: 'Interactive Archive & Logs',
        detail:
          'Modular React 19 components featuring CSS-variable hover highlights, procedural SVG specimens, magnetic triggers, and stateful modal drawers.',
      },
    ],
    challenges:
      'Keeping pinned scroll transitions, live hero video playback, pointer-reactive hover highlights, and a floating particle field running smoothly together required syncing Lenis directly onto GSAP’s ticker, sticking to GPU-composited transforms, and honoring reduced-motion preferences everywhere.',
    stack: ['React 19', 'Vite', 'Tailwind CSS v4', 'Lenis', 'GSAP', 'Motion', 'Lucide React'],
    relatedSkills: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Figma', 'Git & GitHub'],
    liveUrl: 'https://not-human10.vercel.app/',
    displayUrl: 'not-human10.vercel.app',
    repoUrl: 'https://github.com/basantaduwal/notHuman',
  },
  {
    id: 'mini-daraz',
    index: '02',
    title: 'Mini Daraz',
    subtitle: 'Full-Stack MERN E-Commerce Platform',
    category: 'Full-Stack',
    featured: true,
    year: '2026',
    role: 'Full-Stack Developer',
    summary:
      'A full-stack MERN storefront and order management platform with Customer and Admin roles, JWT and Google OAuth authentication, product image uploads, persistent cart, checkout, and an admin console.',
    overview:
      'Mini Daraz models a complete multi-role marketplace built with React 19, Vite 8, Tailwind CSS v4, Express 4, and MongoDB. Shoppers browse departments, filter with URL-synced search and price ranges, check out through a multi-step flow, and track order history, while administrators monitor live revenue metrics and manage inventory, orders, and users.',
    highlights: [
      'Engineered a storefront with department navigation, URL-synced keyword and price-range filtering, live stock counts, persistent cart, checkout receipts, and order history tracking.',
      'Implemented JWT authentication with bcryptjs password hashing alongside Google OAuth sign-in via @react-oauth/google and google-auth-library.',
      'Hardened Express REST APIs using helmet, cors, express-rate-limit, and express-validator request validation.',
      'Built an Admin console featuring paid revenue metrics, product inventory CRUD with Multer image uploads, order status management, and a user directory.',
    ],
    architecture: [
      {
        label: 'Client Storefront',
        detail:
          'React 19, Vite 8, Tailwind CSS v4, React Router 7, and Axios managing URL-synced filters, cart state, Google OAuth, and role-protected routes.',
      },
      {
        label: 'Hardened REST API',
        detail:
          'Node.js and Express 4 backend with JWT + Google token verification, Multer uploads, rate limiting, helmet headers, and input validation.',
      },
      {
        label: 'Database Layer',
        detail:
          'MongoDB with Mongoose 8 schemas powering user roles, product catalog stock, payment states, and fulfillment status tracking.',
      },
    ],
    challenges:
      'Coordinating dual authentication flows (JWT and Google OAuth), role-based admin authorization, and file uploads across separate client and server builds required consistent validation middleware and strict CORS/token handling.',
    stack: ['React 19', 'Vite 8', 'Tailwind CSS v4', 'Node.js', 'Express 4', 'MongoDB', 'JWT & Google OAuth'],
    relatedSkills: ['React.js', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Git & GitHub', 'HTML5', 'CSS3'],
    liveUrl: 'https://mini-daraz-mern.vercel.app/',
    displayUrl: 'mini-daraz-mern.vercel.app',
    repoUrl: 'https://github.com/basantaduwal/miniDaraz',
  },
  {
    id: 'gaminlib',
    index: '03',
    title: 'GaminLib',
    subtitle: 'Video Game Library Tracker',
    category: 'Frontend',
    year: '2026',
    role: 'Frontend Developer',
    summary:
      'A personal video game library tracker built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, and Zustand to organize collections, track play status, and view collection stats.',
    overview:
      'GaminLib helps players catalog and monitor their video game backlog in a clean multi-page interface. Powered by centralized Zustand state, it provides real-time counts across Total, Completed, Playing, and New titles, genre and play-status filtering, a collection dashboard, and an import flow supporting custom cover images.',
    highlights: [
      'Built landing page navigation with live collection statistics (Total, Completed, Playing, and New).',
      'Implemented a searchable library view with filtering by genre and play status, plus one-click removal.',
      'Created a dashboard overview displaying latest additions, genre breakdowns, and play-state summaries.',
      'Added an Import Game form supporting cover image uploads, release year, genre, platform, status, and descriptions.',
    ],
    architecture: [
      {
        label: 'App Router Pages',
        detail:
          'Next.js 16 routes separating the landing experience, searchable library, analytics dashboard, import game form, and login UI.',
      },
      {
        label: 'Zustand Store',
        detail:
          'Centralized reactive store (gameStore) keeping stats, filtered catalog results, and dashboard breakdowns instantly synchronized.',
      },
      {
        label: 'Typed UI Layer',
        detail:
          'TypeScript, React 19, Tailwind CSS v4, and Lucide React icons delivering responsive layouts across desktop and mobile viewports.',
      },
    ],
    challenges:
      'Keeping aggregate stats, genre breakdowns, and filtered library lists strictly consistent after adding or deleting titles with cover previews stayed clean and fast through a single Zustand store.',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Zustand', 'Lucide React'],
    relatedSkills: ['Next.js', 'React.js', 'JavaScript', 'HTML5', 'CSS3', 'Git & GitHub'],
    liveUrl: 'https://gaminlib.vercel.app/',
    displayUrl: 'gaminlib.vercel.app',
    repoUrl: 'https://github.com/basantaduwal/GaminLib',
  },
  {
    id: 'codelecta',
    index: '04',
    title: 'Codelecta',
    subtitle: 'Static Online Learning Platform',
    category: 'Frontend',
    year: '2025 – 2026',
    role: 'Frontend Developer',
    summary:
      'A responsive multi-page educational website built with HTML5, CSS3, and vanilla JavaScript featuring a six-course programming catalog, dedicated course detail pages, account UI flows, and support pages.',
    overview:
      'Codelecta is a pure frontend static learning platform requiring no backend or build step. It organizes core programming topics — HTML, Python, React Basics, Java, C, and PHP — with dedicated course pages, reusable shared styling tokens, responsive navigation, and complete informational and account interface pages.',
    highlights: [
      'Built a programming course catalog and six individual course detail pages covering HTML, Python, React Basics, Java, C, and PHP.',
      'Structured modular shared stylesheets (theme, navbar, footer, responsive) alongside page-specific CSS3 layouts.',
      'Implemented mobile-friendly shared navigation toggle behavior with lightweight vanilla JavaScript (menu.js).',
      'Designed account UI pages (Login, Sign Up, Forgot Password) plus About Us, Services, Contact, Feedback, Payment, and Policy pages.',
    ],
    architecture: [
      {
        label: 'Semantic Multi-Page HTML',
        detail:
          'Zero-dependency HTML5 pages cleanly organized into dedicated directories for courses, account flows, and support documentation.',
      },
      {
        label: 'Modular CSS3 System',
        detail:
          'Shared theme variables paired with reusable navbar, footer, and responsive stylesheets for visual consistency across every view.',
      },
      {
        label: 'Vanilla JS Navigation',
        detail:
          'Lightweight shared menu script handling responsive toggle interactions with Font Awesome icons loaded via CDN.',
      },
    ],
    challenges:
      'Maintaining uniform navigation, theming, and responsive spacing across dozens of static pages without a frontend framework required disciplined shared CSS architecture and clean folder conventions.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Font Awesome', 'Responsive Design'],
    relatedSkills: ['HTML5', 'CSS3', 'JavaScript', 'Figma', 'Git & GitHub', 'Documentation'],
    liveUrl: 'https://codelecta.vercel.app/',
    displayUrl: 'codelecta.vercel.app',
    repoUrl: 'https://github.com/Codelecta/Codelecta',
  },
  {
    id: 'youtube-clone',
    index: '05',
    title: 'YouTube Clone',
    subtitle: 'Live Video Streaming Interface',
    category: 'Frontend',
    year: '2026',
    role: 'Frontend Developer',
    summary:
      'A responsive YouTube clone powered by React 19, Vite, React Router 7, and the YouTube Data API v3 featuring category-filtered feeds, an embedded watch page, live statistics, comments, and recommendations.',
    overview:
      'YouTube Clone replicates the core browsing and playback workflow of YouTube using real data from the YouTube Data API v3. Users can switch between nine trending categories via a collapsible sidebar and open any video on a dedicated watch route complete with live view and like counts, channel subscriber data, relative timestamps, comment threads, and dynamic related recommendations.',
    highlights: [
      'Integrated the YouTube Data API v3 to fetch trending videos across Home, Gaming, Automobiles, Sports, Entertainment, Tech, Music, Blogs, and News.',
      'Built a collapsible sidebar category feed paired with clean client-side routing using React Router 7.',
      'Created a watch page featuring an embedded YouTube player, live view/like counts, relative timestamps (Moment.js), channel avatar, subscriber totals, descriptions, and comments.',
      'Dynamically populated related popular video recommendations matched to the active video category.',
    ],
    architecture: [
      {
        label: 'Feed & Routing',
        detail:
          'React 19 and React Router 7 built with Vite to handle seamless switching between the category grid and dynamic watch routes.',
      },
      {
        label: 'YouTube Data API v3',
        detail:
          'Live REST queries retrieving category feeds, video statistics, channel metadata, comment threads, and category-matched suggestions.',
      },
      {
        label: 'Formatting & Tooling',
        detail:
          'Moment.js for human-readable publish timestamps, responsive custom CSS layouts, and Oxlint for fast static linting.',
      },
    ],
    challenges:
      'Coordinating chained API fetches on the video watch page — loading channel statistics, comment threads, and category recommendations alongside the player — while keeping route transitions snappy and responsive.',
    stack: ['React 19', 'Vite', 'React Router 7', 'YouTube Data API v3', 'Moment.js', 'CSS3'],
    relatedSkills: ['React.js', 'JavaScript', 'REST APIs', 'HTML5', 'CSS3', 'Git & GitHub'],
    liveUrl: 'https://youtube-clone-bd10.vercel.app/',
    displayUrl: 'youtube-clone-bd10.vercel.app',
    repoUrl: 'https://github.com/basantaduwal/youtubeClone',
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
