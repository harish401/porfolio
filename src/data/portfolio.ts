export const profile = {
  name: 'Harish S',
  role: 'Senior Frontend Engineer',
  email: 'harisreenew18@gmail.com',
  linkedin: import.meta.env.PUBLIC_LINKEDIN_URL || '',
  github: import.meta.env.PUBLIC_GITHUB_URL || '',
  location: 'India',
  description:
    'Senior Frontend Engineer Harish S builds scalable web and mobile products with React, Next.js and React Native, with a focus on architecture and delivery.',
};

export const skills = [
  {
    id: 'frontend',
    label: 'Frontend',
    eyebrow: '01 / Interface engineering',
    description: 'Fast, accessible product interfaces with a clear design system and a careful eye for the details.',
    tools: ['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
    logos: [
      { name: 'React.js', file: 'react.svg' },
      { name: 'Next.js', file: 'nextdotjs.svg' },
      { name: 'JavaScript', file: 'javascript.svg' },
      { name: 'Tailwind CSS', file: 'tailwindcss.svg' },
      { name: 'TypeScript', file: 'typescript.svg' },
    ],
  },
  {
    id: 'mobile',
    label: 'Mobile',
    eyebrow: '02 / Cross-platform',
    description: 'Shared product experiences that feel considered on every screen and platform.',
    tools: ['React Native', 'Expo', 'Android', 'iOS', 'EAS Build & Submit'],
    logos: [
      { name: 'React Native', file: 'react.svg' },
      { name: 'Expo', file: 'expo.svg' },
      { name: 'Android', file: 'android.svg' },
      { name: 'iOS', file: 'apple.svg' },
    ],
  },
  {
    id: 'architecture',
    label: 'Architecture',
    eyebrow: '03 / Systems that scale',
    description: 'Reusable foundations that help teams ship consistently as products and teams grow.',
    tools: ['Reusable Components', 'Design Systems', 'Micro Frontends', 'Module Federation', 'Shared Packages', 'Docker', 'Kubernetes', 'GraphQL', 'PostgreSQL'],
    logos: [
      { name: 'Docker', file: 'docker.svg' },
      { name: 'Kubernetes', file: 'kubernetes.svg' },
      { name: 'GraphQL', file: 'graphql.svg' },
      { name: 'PostgreSQL', file: 'postgresql.svg' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    eyebrow: '04 / Product integration',
    description: 'Reliable connections between user-facing experiences, APIs and the services behind them.',
    tools: ['Node.js', 'NestJS', 'MongoDB', 'Python', 'REST APIs', 'JWT Authentication'],
    logos: [
      { name: 'Node.js', file: 'nodedotjs.svg' },
      { name: 'NestJS', file: 'nestjs.svg' },
      { name: 'MongoDB', file: 'mongodb.svg' },
      { name: 'Python', file: 'python.svg' },
    ],
  },
  {
    id: 'cloud',
    label: 'Cloud & AI',
    eyebrow: '05 / Modern workflows',
    description: 'Practical tooling for shipping, collaborating and building with emerging capabilities.',
    tools: ['Google Cloud Platform', 'AWS', 'Jenkins', 'Cloudflare', 'Cloud Run', 'Cloud Storage', 'Cloud Build', 'Docker', 'Claude Code', 'Cursor', 'Codex'],
    logos: [
      { name: 'Google Cloud', file: 'googlecloud.svg' },
      { name: 'AWS', file: 'aws.svg' },
      { name: 'Jenkins', file: 'jenkins.svg' },
      { name: 'Cloudflare', file: 'cloudflare.svg' },
    ],
  },
];

export const experience = [
  {
    company: 'YUVERSE',
    role: 'Technical Lead / Frontend Lead',
    dates: 'Nov 2025 — Present',
    place: 'India',
    summary: 'Guide product execution from requirements to delivery, aligning stakeholders and cross-functional teams around clear priorities.',
    details: ['Lead delivery planning and coordination', 'Guide frontend, backend, AI and design teams', 'Drive frontend architecture decisions'],
  },
  {
    company: 'YUBI',
    role: 'Frontend Engineer',
    dates: 'May 2024 — Nov 2025',
    place: 'India',
    summary: 'Built and contributed to web and mobile product experiences across SaaS, social and audio streaming.',
    details: ['Developed the official website with Next.js', 'Built reusable React components and dashboards', 'Contributed to social and audio-streaming products'],
  },
  {
    company: 'WIZ BUSINESS SOLUTIONS',
    role: 'Software Developer',
    dates: 'Sep 2023 — May 2024',
    place: 'Technopark, Trivandrum',
    summary: 'Worked across multi-module mobile applications and backend integrations.',
    details: ['Developed React Native application modules', 'Contributed to NestJS services and API integration', 'Worked with modular product architecture'],
  },
  {
    company: 'NURAC SOLUTIONS',
    role: 'Junior Software Developer',
    dates: 'Feb 2023 — Sep 2023',
    place: 'Kollam',
    summary: 'Built web and mobile features while strengthening core frontend engineering skills.',
    details: ['Developed React.js interfaces', 'Worked with HTML, CSS and mobile features', 'Integrated APIs and debugged product issues'],
  },
];

export const work = [
  {
    number: '01',
    title: 'SaaS & business dashboards',
    category: 'PRODUCT INTERFACES',
    description: 'Clear, data-rich interfaces for products where teams need to understand the next step quickly.',
    contribution: 'Frontend engineering · Reusable UI · Product delivery',
    tools: ['Next.js', 'React', 'TypeScript'],
    visual: 'dashboard',
  },
  {
    number: '02',
    title: 'Mobile & audio experiences',
    category: 'CROSS-PLATFORM',
    description: 'Mobile product flows built to make everyday tasks feel direct, consistent and easy to return to.',
    contribution: 'React Native · API integration · Interface systems',
    tools: ['React Native', 'Expo', 'Node.js'],
    visual: 'mobile',
  },
  {
    number: '03',
    title: 'Frontend systems & delivery',
    category: 'ENGINEERING SYSTEMS',
    description: 'Shared patterns and architecture that keep product work cohesive across teams and codebases.',
    contribution: 'Architecture · Components · Team collaboration',
    tools: ['Design Systems', 'Module Federation', 'GCP'],
    visual: 'system',
  },
];

export const projects = [
  {
    number: '01', title: 'Fishermen Registration App', category: 'MOBILE / GOOGLE PLAY',
    description: 'A fishermen registration app created for a government college project, with clear mobile onboarding flows.',
    contribution: 'React Native · Mobile interface · Product delivery',
    tools: ['React Native', 'Expo'], visual: 'fishermen',
    href: 'https://play.google.com/store/apps/details?id=com.hari401.myapp', linkLabel: 'Google Play',
  },
  {
    number: '02', title: 'Unique Mentors — iOS', category: 'MOBILE / APP STORE',
    description: 'A mobile companion for learners exploring healthcare licensing and career programs.',
    contribution: 'React Native · Cross-platform product',
    tools: ['React Native', 'Expo'], visual: 'mentor-app',
    href: 'https://apps.apple.com/in/app/unique-mentors/id6758348129', linkLabel: 'App Store',
  },
  {
    number: '03', title: 'Unique Mentors', category: 'WEB / EDUCATION',
    description: 'A learning and guidance platform for healthcare professionals planning an overseas career.',
    contribution: 'Frontend engineering · Product experience',
    tools: ['Next.js', 'React', 'TypeScript'], visual: 'mentor-web',
    href: 'https://www.uniquementors.com/', linkLabel: 'Visit website',
  },
  {
    number: '04', title: 'Finishing School', category: 'WEB / LEARNING',
    description: 'A clear starting point for students exploring courses, training and career pathways.',
    contribution: 'Frontend engineering · Responsive web',
    tools: ['React', 'JavaScript', 'CSS'], visual: 'finishing',
    href: 'https://www.finishingschool.info/', linkLabel: 'Visit website',
  },
  {
    number: '05', title: 'Artist Nation', category: 'WEB / EXPERIENCES',
    description: 'A cinematic showcase for live events, brand experiences and productions.',
    contribution: 'Frontend engineering · Visual storytelling',
    tools: ['React', 'Motion', 'Responsive UI'], visual: 'artist',
    href: 'https://artistnation.in/', linkLabel: 'Visit website',
  },
  {
    number: '06', title: 'YuVerse', category: 'AI / TEAM CONTRIBUTION',
    description: 'Contributed as part of a cross-functional team building customer-facing AI products.',
    contribution: 'Team contribution · Frontend engineering · Product delivery',
    tools: ['React', 'AI products', 'Team delivery'], visual: 'yuverse',
    href: 'https://www.yuverse.ai/', linkLabel: 'Visit website',
  },
];

export const linkedinPosts = [
  'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7523461143755988992?compact=1',
  'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7374148970186678274?compact=1',
  'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7281202732307202048?compact=1',
];

export const workflow = [
  ['01', 'Understand', 'Find the real user and product need.'],
  ['02', 'Plan', 'Choose an architecture that fits.'],
  ['03', 'Build', 'Create clear, reusable interfaces.'],
  ['04', 'Integrate', 'Connect APIs and teams.'],
  ['05', 'Refine', 'Test, tune and improve.'],
  ['06', 'Deliver', 'Ship with confidence.'],
];
