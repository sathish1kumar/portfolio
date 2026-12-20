export const PERSONAL_INFO = {
  name: 'Sathish Kumar',
  title: 'Software Engineer | SDE',
  heroDescription:
    'Passionate Software Engineer with a strong foundation in Java, Data Structures and Algorithms, Full Stack Development, and Backend Engineering. I enjoy solving complex problems and building scalable, secure, and user-friendly applications.',
  email: 'sk4319736@gmail.com',
  resumePath: '/Sathish_Kumar_Resume.pdf',
  resumeFilename: 'Sathish_Kumar_Resume.pdf',
  socials: {
    github: 'https://github.com/sathish1kumar',
    linkedin: 'https://www.linkedin.com/in/sathish-kumar',
    leetcode: 'https://leetcode.com/u/sathishkumar08/',
    geeksforgeeks: 'https://www.geeksforgeeks.org/user/skcodes/',
    email: 'mailto:sk4319736@gmail.com',
  },
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_INFO = {
  paragraphs: [
    'I am Sathish Kumar, a B.Tech Information Technology graduate from Mahendra Engineering College, Namakkal. I am passionate about software engineering, backend development, and building full-stack applications.',
    'My technical interests include Java, Spring Boot, React.js, SQL, Data Structures and Algorithms, and software development.',
    'I continuously improve my problem-solving skills by practicing coding challenges and developing real-world projects.',
  ],
  highlights: [
    { label: 'Degree', value: 'B.Tech Information Technology' },
    { label: 'Institution', value: 'Mahendra Engineering College' },
    { label: 'Academic Score', value: 'CGPA: 7.02' },
    { label: 'Problem Solving', value: '300+ Coding Problems Solved' },
  ],
};

export const SKILL_CATEGORIES = [
  {
    category: 'Programming Languages',
    skills: ['Java', 'SQL'],
  },
  {
    category: 'Frontend',
    skills: ['HTML', 'CSS', 'React.js'],
  },
  {
    category: 'Backend',
    skills: ['Spring Boot'],
  },
  {
    category: 'Database',
    skills: ['MySQL'],
  },
  {
    category: 'Frameworks & Technologies',
    skills: ['Spring Data JPA', 'Hibernate'],
  },
  {
    category: 'Tools',
    skills: ['GitHub'],
  },
];

export const PROJECTS = [
  {
    id: 'dna-steganography',
    name: 'DNA Steganography',
    duration: 'July 2025 – October 2025',
    description: [
      'Developed a secure image-to-image data hiding system using DNA encoding, XOR encryption, and Zero Steganography.',
      'Implemented image pixel conversion into DNA sequences to improve data confidentiality and secure communication.',
      'Developed a key-generation mechanism using RGB extraction, binary conversion, DNA encoding, and secret-key-based transformation.',
    ],
    technologies: ['HTML', 'Python', 'MySQL'],
    githubUrl: null,
    liveUrl: null,
    accent: 'from-violet-600/20 via-indigo-600/10 to-transparent',
    tag: 'Security & Cryptography',
  },
  {
    id: 'shopsphere',
    name: 'ShopSphere – Full Stack E-Commerce Web Application',
    duration: 'January 2026 – April 2026',
    description: [
      'Developed a responsive e-commerce application featuring product browsing, search, shopping cart, and checkout functionality.',
      'Implemented secure JWT authentication, REST APIs, and MySQL database integration using Java and Spring Boot.',
      'Integrated Razorpay payments and developed an admin dashboard for managing products, customers, and orders.',
    ],
    technologies: [
      'Java',
      'Spring Boot',
      'Spring Data JPA',
      'Hibernate',
      'MySQL',
      'JWT',
      'REST API',
      'Razorpay',
    ],
    githubUrl: null,
    liveUrl: null,
    accent: 'from-blue-600/20 via-cyan-600/10 to-transparent',
    tag: 'Full Stack Application',
  },
];

export const CODING_PROFILES = [
  {
    name: 'GitHub',
    handle: '@sathish1kumar',
    url: 'https://github.com/sathish1kumar',
    description: 'Source code repositories, full-stack projects, and development work.',
  },
  {
    name: 'LinkedIn',
    handle: 'in/sathish-kumar',
    url: 'https://www.linkedin.com/in/sathish-kumar',
    description: 'Professional profile, experience, and software engineering network.',
  },
  {
    name: 'LeetCode',
    handle: 'sathishkumar08',
    url: 'https://leetcode.com/u/sathishkumar08/',
    description: 'Data Structures & Algorithms practice and problem-solving track.',
  },
  {
    name: 'GeeksforGeeks',
    handle: 'skcodes',
    url: 'https://www.geeksforgeeks.org/user/skcodes/',
    description: 'Algorithmic challenges, coding practice, and core CS fundamentals.',
  },
];

export const EDUCATION = [
  {
    degree: 'B.Tech – Information Technology',
    institution: 'Mahendra Engineering College, Namakkal',
    period: 'May 2026',
    score: 'CGPA: 7.02',
  },
  {
    degree: 'Higher Secondary Education (12th)',
    institution: 'P.R.G.B.H. Secondary School, Krishnagiri',
    period: '2020 – 2022',
    score: 'Percentage: 83.1%',
  },
  {
    degree: 'SSLC (10th)',
    institution: 'P.R.G.B.H. Secondary School, Krishnagiri',
    period: '2016 – 2019',
    score: 'Percentage: 90.5%',
  },
];

export const CERTIFICATIONS = [
  {
    issuer: 'HackerRank',
    title: 'Problem Solving (Basic) Certified',
  },
  {
    issuer: 'Great Learning',
    title: 'Front-end Development (CSS) Certified',
  },
  {
    issuer: 'MongoDB Atlas',
    title: 'Back-end Development (MongoDB) Certified',
  },
];

export const ACHIEVEMENTS = [
  '2nd Rank in School – SSLC Examination (90.5%).',
  '2nd Rank in School – HSC Examination (83.1%).',
  '1st Prize – District Level Quiz Competition (2019).',
  '2nd Prize – School Level Speech Competition (2016).',
  'Solved 300+ coding problems on GeeksforGeeks and LeetCode.',
];
