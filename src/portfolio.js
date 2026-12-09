const header = {
  homepage: 'https://github.com/HuynhQuocTien',
  title: 'HQT.',
}

const about = {
  name: 'Huynh Quoc Tien',
  role: 'Software Engineer | Full-Stack Developer',
  description:
    'Software Engineering graduate who builds web applications that help people book appointments, submit workplace safety reports, and manage online tournaments. Experienced in frontend development and backend services, with hands-on project experience delivering software used by real customers. Skilled in Node.js, TypeScript, React, and relational databases.',
  resume: 'My_Resume.pdf',
  social: {
    linkedin: 'https://linkedin.com/in/huynhquoctienn',
    github: 'https://github.com/HuynhQuocTien',
    gitlab: 'https://gitlab.com/HuynhQuocTien',
    email: 'quoctien01062003@gmail.com',
  },
}

const experience = [
  {
    title: 'Freelance Full-Stack Developer',
    company: 'Chip-equipped Driving Test Booking System (Client Project)',
    location: 'Ho Chi Minh City, Vietnam',
    date: 'Dec 2025 – May 2026',
    details: [
      'Delivered a booking website for chip-equipped driving test simulations, used by customers to choose and reserve available test times and vehicles.',
      'Prevented double bookings by locking a slot when a booking starts and broadcasting availability updates in real time (under 100 ms).',
      'Automatically released unpaid reservations after 15 minutes, returning unused test slots to the schedule.',
      'Built a visual schedule for customers and staff to compare slots across vehicles, and generated VietQR payment details automatically.',
      'Protected customer and staff actions with secure sign-in and role-based access control.',
    ],
  },
  {
    title: 'Backend Developer Intern',
    company: 'VNA International Technology JSC',
    location: 'Ho Chi Minh City, Vietnam',
    date: 'May 2025 – Nov 2025',
    details: [
      'Built backend features for a workplace safety reporting system, helping businesses submit reports online and administrators review submissions; manual reporting time fell by 30%.',
      'Created sign-in, email password recovery, business and user management, role permissions, report setup, and report submission and review features.',
      'Designed the database and implemented secure sign-in and access checks so users could perform only actions allowed for their role.',
      'Automated email notifications and file handling, including removal of outdated files, reducing routine follow-up and storage work.',
      'Provided API instructions and examples through Swagger and Postman, helping the frontend team integrate with the backend 20% faster.',
    ],
  },
  {
    title: 'IT Technician (Network & Computer Installation)',
    company: 'Dai Duong Informatics Company (Tin Hoc Dai Duong)',
    location: 'Ho Chi Minh City, Vietnam',
    date: 'Jul 2024 – Jan 2025',
    details: [
      'Configured customer local networks and terminated Ethernet cables, applying company training to support reliable on-site connectivity.',
      'Installed and configured computer workstations at primary and secondary schools, preparing classroom equipment for use by teachers and students.',
      "Worked with senior technicians and followed company procedures to complete on-site equipment installations.",
    ],
  },
]

const projects = [
  {
    name: 'Ecommerce Affiliate & Cashback System',
    description:
      'Built and launched a personal shopping affiliate and cashback service with a collaborator. Connects to Telegram and Zalo for shopping links and cashback updates, automates cashback calculations, commission sharing, and order checks, and includes VietQR tools for customer payouts. Maintained with automated deployment and monitoring; 99.9% uptime.',
    stack: [
      'Node.js',
      'MongoDB',
      'Awilix (IoC)',
      'Socket.io',
      'Chrome Extension MV3',
      'Telegram',
      'Zalo',
      'Docker',
    ],
    telegram: 'https://t.me/san_xu_bot',
    livePreview: 'https://t.me/san_xu_bot',
    sourceCode: '',
    date: 'Aug 2026 – Present',
  },
  {
    name: 'Swarm.io - Multiplayer .io Game',
    description:
      'Built a real-time multiplayer arena game running at 60 FPS for more than 50 players on one map. The server controls game rules and sends updates 60 times per second. Grouping players by nearby map areas reduced collision checks, and update delivery time was cut by 50% to under 50 ms.',
    stack: ['ReactJS', 'Node.js', 'Socket.io', 'Redis', 'Canvas'],
    sourceCode: 'https://gitlab.com/HuynhQuocTien/swarm.io',
    livePreview: 'https://swarm-io-w0qj.onrender.com/',
    date: 'Jun 2026 – Present',
  },
  {
    name: 'Esports Tournament Management Platform',
    description:
      'Built a platform for organizers to create esports tournaments, manage teams, and follow match results, supporting more than 100 tournaments at once. Automatically generated schedules for two common formats, reducing setup time by 80%, and synchronized match results and brackets in real time in under 100 ms. Automated releases to reduce deployment time by 50%.',
    stack: ['ReactJS', 'NestJS', 'PostgreSQL', 'Redis', 'Docker', 'CI/CD'],
    sourceCode: 'https://github.com/HuynhQuocTien/esports-tournament-platform',
    livePreview: 'https://etp-frontend-gamma.vercel.app/',
    date: 'Jul 2025 – Jan 2026',
  },
  {
    name: 'Multiplayer Real-Time Tetris Game',
    description:
      'Built a multiplayer Tetris game for rooms of 10 or more players, keeping game updates in sync in under 50 ms. The server selects and shares each piece sequence so players see the same game state, with rising difficulty, knockouts, and attack lines.',
    stack: ['ReactJS', 'Node.js', 'Socket.io', 'CI/CD'],
    sourceCode: 'https://gitlab.com/HuynhQuocTien/tetris-game',
    livePreview: 'https://tetris-game-fe.onrender.com',
    date: 'Sep 2025 – Nov 2025',
  },
  {
    name: 'Ecommerce Website',
    description:
      'Built an online store where customers can browse products, manage a cart, and place orders; it handled more than 500 requests per day. Added role-based account access and database indexes that returned product searches in under 200 ms. Reduced average page load time by 30% with asynchronous server operations.',
    stack: ['C#', 'ASP.NET', 'MSSQL', 'ReactJS', 'Socket.io'],
    sourceCode: 'https://github.com/HuynhQuocTien/e-commerce-website.git',
    date: 'Oct 2024 – Dec 2024',
  },
]

const skills = [
  {
    category: 'Backend',
    items: [
      'NestJS',
      'TypeScript',
      'Node.js',
      'Express.js',
      'Socket.io',
      'RESTful API',
      'Hexagonal Architecture',
      'Awilix (IoC)',
      'JWT',
      'RBAC',
    ],
  },
  {
    category: 'Frontend',
    items: [
      'ReactJS',
      'Next.js 15 (App Router)',
      'HTML5 / CSS3',
      'Tailwind CSS',
      'Ant Design',
      'Responsive Web Design',
    ],
  },
  {
    category: 'Database',
    items: [
      'PostgreSQL',
      'MongoDB',
      'Redis (Pub/Sub & Caching)',
      'MySQL',
      'MSSQL',
      'Prisma ORM',
      'TypeORM',
    ],
  },
  {
    category: 'DevOps & Tools',
    items: [
      'Docker',
      'CI/CD (GitLab / GitHub Actions)',
      'Git',
      'Swagger / OpenAPI',
      'Postman',
      'Linux',
    ],
  },
]

const education = [
  {
    degree: 'Bachelor of Engineering in Software Engineering',
    school: 'Sai Gon University',
    location: 'Ho Chi Minh City, Vietnam',
    date: '2021 – 2026',
    gpa: '2.89 / 4.0',
  },
]

const contact = {
  email: 'quoctien01062003@gmail.com',
  phone: '(+84) 974 975 649',
}

export { header, about, projects, skills, experience, education, contact }
