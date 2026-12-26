export const PROFILE = {
  brand: 'bp',
  firstName: 'NIVEDITHA',
  lastName: 'BP.',
  fullName: 'Niveditha B P',
  role: 'Computer Science and Engineering student',
  tagline:
    'Computer Science and Engineering student building backend and full-stack applications.',
  phoneDisplay: '+91 75103 88496',
  phoneHref: 'tel:+917510388496',
  email: 'nivedithanbp@gmail.com',
  emailHref: 'mailto:nivedithanbp@gmail.com',
  linkedinHandle: 'niveditha-bp-42a665284',
  linkedinUrl: 'https://www.linkedin.com/in/niveditha-bp-42a665284',
  githubHandle: 'Nivedithabp18',
  githubUrl: 'https://github.com/Nivedithabp18',
  location: 'Kannur',
  summary:
    'Computer Science and Engineering student with experience in developing backend and full-stack applications using Java, C++, JavaScript, Node.js, MongoDB, and AWS. Interested in software development, with a focus on building functional, reliable, and scalable applications. Seeking a Software Development Engineer internship to apply technical skills and gain industry experience.',
  videoUrl: '/assets/aistudio/kling_20261226_VIDEO_make_the_p_3278_0_0a48f2ab.mp4',
};

export const MARQUEE_TECH = [
  'NODE.JS',
  'MONGODB',
  'AWS',
  'PYTHON',
  'C++',
  'DOCKER',
  'JAVA',
  'REACT.JS',
  'EXPRESS.JS',
  'FLASK',
  'MYSQL',
  'JAVASCRIPT',
  'TAILWIND CSS',
  'REST APIS',
  'GIT',
];

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'FRONTEND',
    description:
      'Building clean, responsive interfaces and component-driven web apps with a focus on clarity, usability, and smooth interactions.',
    skills: ['React.js', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS', 'Figma'],
  },
  {
    id: 'backend',
    title: 'BACKEND & DATABASES',
    description:
      'Designing reliable REST APIs, authentication workflows, and structured schemas for persistent, scalable data management.',
    skills: ['Node.js', 'Express.js', 'Flask', 'MongoDB', 'MySQL', 'REST APIs'],
  },
  {
    id: 'languages',
    title: 'PROGRAMMING LANGUAGES',
    description:
      'Strong core foundation in algorithms, object-oriented programming, systems fundamentals, and full-stack scripting.',
    skills: ['C++', 'C', 'Java', 'JavaScript', 'SQL', 'Python'],
  },
  {
    id: 'cloud-ai',
    title: 'CLOUD, TOOLS & AI',
    description:
      'Deploying cloud workflows, containerizing services, and integrating AI assistants for practical developer productivity.',
    skills: [
      'AWS',
      'Docker',
      'Git',
      'GitHub',
      'Postman',
      'VS Code',
      'Claude AI',
      'Claude Code',
      'ChatGPT',
    ],
  },
];

export interface TimelineEntry {
  id: string;
  type: 'experience' | 'education' | 'leadership' | 'community';
  title: string;
  organization: string;
  period: string;
  meta?: string;
  highlights: string[];
  tech?: string[];
}

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'genz-intern',
    type: 'experience',
    title: 'Full Stack Development Intern',
    organization: 'GenZ EducateWing',
    period: 'Jan 2025 – Mar 2025',
    meta: 'Internship · Remote',
    highlights: [
      'Developed and maintained a full-stack web application using the MERN stack, focusing on React.js frontend development.',
      'Integrated frontend components with backend APIs and handled application data dynamically.',
    ],
    tech: ['MERN Stack', 'React.js', 'Figma', 'Tailwind CSS', 'MongoDB'],
  },
  {
    id: 'btech-sit',
    type: 'education',
    title: 'B.Tech in Computer Science Engineering',
    organization: 'Srinivas Institute of Technology, Mangalore, Karnataka',
    period: 'Sep 2023 – 2027',
    meta: 'CGPA: 9.65 / 10',
    highlights: [
      'Secured Academic Topper in the 2nd year of B.Tech (2024–2025).',
    ],
  },
  {
    id: 'asics',
    type: 'leadership',
    title: 'Joint Technical Coordinator',
    organization: 'ASICS Association',
    period: '2024 – 2025',
    highlights: [
      'Coordinated technical activities, student sessions, and collaborative initiatives across the association.',
    ],
  },
  {
    id: 'xlpro',
    type: 'community',
    title: 'Member & Event Volunteer',
    organization: 'XL Pro Developers Community',
    period: '2025 – 2026',
    highlights: [
      'Active member of the XL Pro developers community (2025–2026).',
      'Volunteered for XL Pro Community Codeathon 2.0 (2025) and Codeathon 3.0 (2026).',
    ],
  },
];

export interface CertificateImageItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  src: string;
  driveUrl: string;
}

export const DRIVE_FOLDER_URL =
  'https://drive.google.com/drive/folders/1X9Tmn5R1UazwWDHB-0QmLNks7BF4stej';

export const CERTIFICATE_IMAGES: CertificateImageItem[] = [
  {
    id: 'zero-trust',
    title: 'Zero Trust Cloud Security Virtual Internship',
    issuer: 'AICTE – EduSkills · Zscaler',
    date: 'Apr – Jun 2026',
    src: '/assets/certificates/cert_17_zero_trust.png',
    driveUrl:
      'https://drive.google.com/file/d/1senEExPt-aSqS4R0iPDEZm-I43sJckGE/view',
  },
  {
    id: 'mongodb-ibm',
    title: 'No SQL – MongoDB',
    issuer: 'IBM Career Education · Etrain',
    date: 'Oct 2026',
    src: '/assets/certificates/cert_01_su23cs318_1.png',
    driveUrl:
      'https://drive.google.com/file/d/1byuRiM6pG3BKjHPkIIHHdQTKsib6wsdI/view',
  },
  {
    id: 'containers-k8s',
    title: 'Introduction to Containers, Kubernetes & OpenShift',
    issuer: 'IBM · Etrain Education',
    date: 'Oct 2026',
    src: '/assets/certificates/cert_02_su23cs318_2.png',
    driveUrl:
      'https://drive.google.com/file/d/1jZ_UIBdWCWg4JAoKfidf-A3n3ck-pon0/view',
  },
  {
    id: 'dsa-c-internship',
    title: 'DSA in C With Project Virtual Internship',
    issuer: 'AICTE – EduSkills',
    date: 'Jan – Mar 2026',
    src: '/assets/certificates/cert_07_dsa_c_internship.png',
    driveUrl:
      'https://drive.google.com/file/d/1Xq_yMmnPUepWyixZhiVdwMyGhzz6zrwG/view',
  },
  {
    id: 'java-certiport',
    title: 'IT Specialist — Java',
    issuer: 'Certiport · Pearson',
    date: 'May 2025',
    src: '/assets/certificates/cert_12_java_certiport.png',
    driveUrl:
      'https://drive.google.com/file/d/1F_xmdyMAWAVy0v5FdJ-fF8cru6-ccq8H/view',
  },
  {
    id: 'genz-webdev',
    title: 'Web Development Internship Completion',
    issuer: 'GenZ EducateWing',
    date: 'Jan – Mar 2025',
    src: '/assets/certificates/cert_09_genz.png',
    driveUrl:
      'https://drive.google.com/file/d/1uU-6a_A79mqFkGicOAH-v8jDPHLpcabi/view',
  },
  {
    id: 'hackathon-code4bharat',
    title: 'AINNOVATION 2025_II — Code4Bharat',
    issuer: 'Kyndryl · Microsoft · NMAMIT',
    date: 'Sep 2025',
    src: '/assets/certificates/cert_15_participation.jpg',
    driveUrl:
      'https://drive.google.com/file/d/14xOEWAfY0oXdmy_z3-NXFrWiqFNOtpNJ/view',
  },
  {
    id: 'golang',
    title: 'Modern Golang Programming',
    issuer: 'Infosys Springboard',
    date: 'Mar 2026',
    src: '/assets/certificates/cert_13_golang.png',
    driveUrl:
      'https://drive.google.com/file/d/1v75fqEJ2SBSes9XK2LQ5zPn9_Hv1zL5I/view',
  },
  {
    id: 'mongodb-ethnotech',
    title: 'MongoDB Course (Grade A)',
    issuer: 'Ethnotech Academy · Skill India',
    date: 'Jul 2026',
    src: '/assets/certificates/cert_14_mongodb.png',
    driveUrl:
      'https://drive.google.com/file/d/1Q7JWsHDpUk2ohKEmoYc1kAPQWf28zFNR/view',
  },
  {
    id: 'dsa-c-project',
    title: 'DSA in C Internship Credential',
    issuer: 'EduSkills Academy',
    date: 'Mar 2026',
    src: '/assets/certificates/cert_06_dsa_c_project.png',
    driveUrl:
      'https://drive.google.com/file/d/1Z4urocyN7DetH5WKb0_3MKA1WNo5_G3V/view',
  },
  {
    id: 'html-css',
    title: 'IT Specialist — HTML and CSS',
    issuer: 'Certiport · Pearson',
    date: 'Jan 2025',
    src: '/assets/certificates/cert_10_html_css.png',
    driveUrl:
      'https://drive.google.com/file/d/10R28RpbydYUXiBAb5NRaY---mbHdDH1s/view',
  },
  {
    id: 'microservices',
    title: 'Microservices Architecture & Implementation',
    issuer: 'IBM Career Education Program',
    date: '2026',
    src: '/assets/certificates/cert_03_microservices.png',
    driveUrl:
      'https://drive.google.com/file/d/1UitxW5oYT4GCb4GQhcau718gwXDw-Wyi/view',
  },
  {
    id: 'predictive-spss',
    title: 'Predictive Modeling with IBM SPSS Modeler',
    issuer: 'IBM Career Education Program',
    date: 'Oct 2026',
    src: '/assets/certificates/cert_04_predictive_spss.png',
    driveUrl:
      'https://drive.google.com/file/d/1vT6xqIoprw7ILlajWuZZLqWsMu3ic0cM/view',
  },
  {
    id: 'bigdata-hadoop',
    title: 'Introduction to Big Data, Hadoop & Ecosystems',
    issuer: 'IBM Career Education Program',
    date: '2026',
    src: '/assets/certificates/cert_11_bigdata_hadoop.png',
    driveUrl:
      'https://drive.google.com/file/d/14XQuRmcXmzNH-yIKi0uLsqyROCdt2AH4/view',
  },
  {
    id: 'business-intel',
    title: 'Business Intelligence',
    issuer: 'IBM Career Education Program',
    date: 'Feb 2025',
    src: '/assets/certificates/cert_05_business_intel.png',
    driveUrl:
      'https://drive.google.com/file/d/17KVWsiH9YIH-YHnBPYXuGTBYtdWLW7d2/view',
  },
  {
    id: 'data-vis',
    title: 'Data Visualisation',
    issuer: 'IBM Career Education Program',
    date: 'Jul 2024',
    src: '/assets/certificates/cert_08_data_vis.png',
    driveUrl:
      'https://drive.google.com/file/d/1-wqpg3lnkA9OMd1k1hsD6sNqWz2y1l50/view',
  },
  {
    id: 'rdbms',
    title: 'RDBMS',
    issuer: 'IBM Career Education Program',
    date: 'Mar 2024',
    src: '/assets/certificates/cert_16_rdbms.png',
    driveUrl:
      'https://drive.google.com/file/d/17ePQrw8OyUwIaP7jV0fNjWH86OZkZb88/view',
  },
];

export interface ProjectItem {
  id: 'cloudnotes' | 'learnquiz';
  number: string;
  title: string;
  subtitle: string;
  period: string;
  githubUrl: string;
  theme: 'dark' | 'yellow';
  summary: string;
  bullets: string[];
  tech: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'cloudnotes',
    number: 'PROJECT 01',
    title: 'CloudNotes',
    subtitle: 'AWS Academic Resource Management & AI Study Assistant',
    period: 'Jul 2026 – Aug 2026',
    githubUrl: 'https://github.com/Nivedithabp18/CloudNotes-AWS-StorageApp',
    theme: 'dark',
    summary:
      'Cloud-native academic resource manager combining Amazon S3 storage, DynamoDB metadata, Lambda auto-categorization, and a local Ollama LLM study assistant.',
    bullets: [
      'Developed a cloud-based academic resource management system using Amazon S3 to store study materials and Amazon DynamoDB to manage file metadata, with AWS Lambda for automatic file categorization.',
      'Integrated a local Ollama LLM to provide AI-powered study assistance, enabling students to ask questions about their notes and receive relevant answers and summaries.',
      'Used AWS IAM for access control and Amazon CloudWatch for monitoring and logging, combining cloud storage with AI-assisted learning in a single platform.',
    ],
    tech: [
      'Python',
      'Flask',
      'Amazon S3',
      'Amazon DynamoDB',
      'AWS Lambda',
      'AWS IAM',
      'Amazon CloudWatch',
      'Boto3',
      'Ollama',
    ],
  },
  {
    id: 'learnquiz',
    number: 'PROJECT 02',
    title: 'LearnQuiz',
    subtitle: 'Full-Stack Learning Management & Quiz Platform',
    period: 'Aug 2026 – Sep 2026',
    githubUrl: 'https://github.com/Nivedithabp18/LearnQuiz',
    theme: 'yellow',
    summary:
      'Full-stack LMS supporting course enrollment, chapter-based progress tracking, JWT/bcrypt auth, and timed assessments with server-side validation.',
    bullets: [
      'Developed a full-stack web application featuring course management, student enrollment, chapter-based learning, and persistent learning progress tracking.',
      'Implemented secure user authentication and authorization using JWT and bcrypt, with MongoDB Atlas for persistent data storage.',
      'Engineered a quiz management system with timed assessments, automatic submission, server-side validation, and student-specific results and quiz history.',
    ],
    tech: [
      'React.js',
      'JavaScript',
      'Node.js',
      'Express.js',
      'MongoDB Atlas',
      'Mongoose',
      'JWT',
      'bcrypt',
      'HTML5',
      'CSS',
    ],
  },
];
