/**
 * Central Portfolio Configuration
 * ---------------------------------------------------------------------------
 * Edit personal details, skills, projects, education, and resume availability
 * in this single file. Keep unverified fields as `null` or empty arrays so the
 * UI renders honest, clean states instead of broken links.
 */

export const PERSONAL_INFO = {
  fullName: 'Ayush Kumar Singh',
  monogram: 'AKS',
  roleLabel: 'CSE STUDENT • ASPIRING FRONTEND DEVELOPER',
  roleTitle: 'Aspiring Frontend Developer and CSE Student',
  headline: 'Building the Future, One Line of Code at a Time.',
  heroIntro:
    "I'm a Computer Science and Engineering student at ABES Engineering College, exploring frontend development and building projects that turn ideas into interactive digital experiences.",
  email: 'ayushsingh00002995390@gmail.com',
  githubUrl: 'https://github.com/Ayush-singh627',
  githubHandle: '@Ayush-singh627',
  // Set linkedinUrl to your real profile URL when ready; leave null to omit cleanly.
  linkedinUrl: null,
  college: 'ABES Engineering College, Ghaziabad',
  department: 'Computer Science and Engineering (CSE)',
  degree: 'Bachelor of Technology (B.Tech)',
  academicYear: '2nd Year',
  tagline: 'CSE Student & Aspiring Frontend Developer crafting clean, interactive web experiences.',
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_CONTENT = {
  heading: 'Driven by Curiosity, Grounded in Fundamentals',
  paragraphs: [
    'I am a second-year Computer Science and Engineering (CSE) student at ABES Engineering College, Ghaziabad. My current focus is on strengthening my core programming foundations while exploring modern frontend web development.',
    'From structuring accessible layouts with HTML and CSS to writing interactive logic in JavaScript and solving algorithmic problems in C++, I enjoy turning concepts into tangible, responsive digital interfaces.',
    'This portfolio highlights my academic journey, technical foundation, and college web projects as I continue learning React and preparing for future internships and engineering roles.',
  ],
  themes: [
    {
      id: 'learning',
      title: 'Continuous Learning',
      description:
        'Actively expanding from foundational web technologies into component-driven architecture with React.',
    },
    {
      id: 'problem-solving',
      title: 'Problem-Solving',
      description:
        'Building logical thinking and structured problem-solving habits through C++ and JavaScript.',
    },
    {
      id: 'practical-apps',
      title: 'Practical Web Apps',
      description:
        'Applying classroom concepts to build real-world inspired frontend layouts and shopping interfaces.',
    },
    {
      id: 'craft',
      title: 'Code & Design Craft',
      description:
        'Focusing on clean semantic markup, readable code structure, responsive grids, and thoughtful UI polish.',
    },
  ],
  learningFocus: [
    {
      stage: 'Core Programming',
      detail: 'C++ fundamentals, logic building, and structured problem-solving.',
    },
    {
      stage: 'Web Foundations',
      detail: 'Semantic HTML, modern CSS layouts, and interactive JavaScript.',
    },
    {
      stage: 'Current Focus',
      detail: 'Learning React for modular components, state management, and modern UI workflows.',
    },
  ],
};

export const SKILLS_DATA = {
  established: [
    {
      id: 'html',
      name: 'HTML',
      category: 'Markup & Structure',
      description: 'Semantic page structure, accessible document hierarchy, forms, and clean layout foundations.',
      accent: 'from-orange-400/20 to-purple-500/20',
      badge: 'Core Skill',
    },
    {
      id: 'css',
      name: 'CSS',
      category: 'Styling & Responsive UI',
      description: 'Flexbox, CSS Grid, responsive breakpoints, custom properties, transitions, and visual polish.',
      accent: 'from-sky-400/20 to-blue-500/20',
      badge: 'Core Skill',
    },
    {
      id: 'javascript',
      name: 'JavaScript',
      category: 'Programming & Interactivity',
      description: 'DOM manipulation, event handling, client-side logic, and interactive web experiences.',
      accent: 'from-amber-300/20 to-purple-500/20',
      badge: 'Core Skill',
    },
    {
      id: 'cpp',
      name: 'C++',
      category: 'Fundamentals & Problem-Solving',
      description: 'Core programming fundamentals, control flow, data structures practice, and algorithmic thinking.',
      accent: 'from-indigo-400/20 to-cyan-400/20',
      badge: 'Core Skill',
    },
  ],
  learning: [
    {
      id: 'react',
      name: 'React',
      category: 'Frontend Library',
      description:
        'Currently learning component-based UI architecture, props, state hooks, and building maintainable single-page interfaces.',
      accent: 'from-cyan-400/25 to-purple-500/25',
      badge: 'Currently Learning',
    },
  ],
};

/**
 * PROJECTS CONFIGURATION
 * ---------------------------------------------------------------------------
 * Update `repoUrl`, `liveUrl`, `screenshot`, and `verifiedTech` once your
 * project repositories and live deployments are ready.
 * Leave `repoUrl` / `liveUrl` as `null` when unavailable so no fake or broken
 * links are displayed.
 */
export const PROJECTS_DATA = [
  {
    id: 'ecommerce-website',
    title: 'E-commerce Website',
    category: 'College / Frontend Project',
    status: 'In Development',
    description:
      'An e-commerce web project focused on presenting products through an organized shopping interface. Explore its implementation, interface, and features as the project develops.',
    previewType: 'ecommerce',
    previewCaption: 'Conceptual Interface Preview — Not Live Application',
    screenshot: null,
    // Populate verified technologies once linked to the actual project repository.
    verifiedTech: [],
    techNote:
      'Exact stack & implementation tags are pending repository verification in src/data/portfolioData.js.',
    repoUrl: null,
    liveUrl: null,
    highlights: [
      'Structured product showcase cards with clean visual hierarchy',
      'Category navigation and organized browsing layout',
      'Designed as an academic / college web development project',
    ],
    disclaimer: null,
  },
  {
    id: 'amazon-clone',
    title: 'Amazon Clone',
    category: 'Frontend Practice',
    status: 'Practice Project',
    description:
      'A frontend practice project inspired by an online shopping experience, designed to explore product presentation, page layouts, and web interface development.',
    previewType: 'amazon-clone',
    previewCaption: 'Conceptual Layout Preview — Not Live Application',
    screenshot: null,
    // Populate verified technologies once linked to the actual project repository.
    verifiedTech: [],
    techNote:
      'Exact stack & implementation tags are pending repository verification in src/data/portfolioData.js.',
    repoUrl: null,
    liveUrl: null,
    highlights: [
      'Multi-section storefront layout inspired by large-scale retail interfaces',
      'Focused on navigation bar structure, promotional banners, and product grid spacing',
      'Built strictly as an independent frontend practice exercise',
    ],
    disclaimer:
      'Independent frontend practice project only. Not affiliated with, endorsed by, or connected to Amazon.',
  },
];

export const EDUCATION_DATA = [
  {
    id: 'abes-btech',
    institution: 'ABES Engineering College, Ghaziabad',
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Computer Science and Engineering (CSE)',
    status: 'Currently in 2nd Year',
    focusAreas: [
      'Programming Fundamentals & C++',
      'Web Interface Development (HTML, CSS, JavaScript)',
      'Academic & Midsem Web Projects',
      'Exploring React & Modern Frontend Architecture',
    ],
  },
];

/**
 * RESUME CONFIGURATION
 * ---------------------------------------------------------------------------
 * To enable resume download:
 * 1. Place your real PDF at `public/resume.pdf`
 * 2. Set `available: true` and `filePath: '/resume.pdf'` below
 */
export const RESUME_CONFIG = {
  available: false,
  filePath: null,
  fileName: 'Ayush_Kumar_Singh_Resume.pdf',
  helperText:
    'No resume PDF is attached yet. To enable a real download, place your PDF at public/resume.pdf and set RESUME_CONFIG.available = true in src/data/portfolioData.js.',
};
