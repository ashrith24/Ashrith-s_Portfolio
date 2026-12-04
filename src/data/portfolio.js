// ─────────────────────────────────────────────────────────────
//  All site content lives here. Edit this file, not the components.
//  Images go in /public/assets and are referenced as '/assets/...'
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Srinivasa Ashrith',
  firstName: 'Srinivasa',
  lastName: 'Ashrith',
  initials: 'SA',
  roles: ['UI/UX Designer', 'Frontend Developer', 'DSA Enthusiast'],
  intro:
    'I find joy in learning, creating, exploring, and experiencing life with an open mind. Always curious about what lies ahead, I love seeing things through different perspectives and finding creativity in the little things. I believe every experience has something meaningful to teach.',
  email: 'srinivasaashrithb@gmail.com',
  location: 'Visakhapatnam, India',
  timezone: 'Asia/Kolkata',
  availability: 'Open to Job, Internships & Freelance',
  resume:
    'https://drive.google.com/file/d/1Wg6EzWQVEai5i3lYYzlyyfzqfrc9IH4e/view?usp=drive_link',
  heroPhoto: '/assets/PROFILE.png',
  aboutPhoto: '/assets/_1.JPG',
};

export const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/srinivasa-ashrith-b-20388826b' },
  { label: 'GitHub', href: 'https://github.com/ashrith24' },
  { label: 'Figma', href: 'https://www.figma.com/@ashrith_24' },
  { label: 'LeetCode', href: 'https://leetcode.com/u/Ashrith_B/' },
  { label: 'CodeChef', href: 'https://www.codechef.com/users/ashrith_24' },
];

export const marquee = [
  'Figma', 'UI Design', 'Prototyping', 'React', 'JavaScript', 'HTML / CSS',
  'Tailwind', 'Node.js', 'Java', 'MongoDB', 'MySQL', 'Git',
];

export const about = {
  statement: {
    before: "I'm a designer who codes. I turn ideas into ",
    accent: 'visually compelling',
    after: ', user-friendly experiences.',
  },
  description:
    'A UI designer and frontend developer with a strong interest in UI/UX and frontend technologies, currently exploring AI engineering. I build real-world applications, sharpen my problem solving through DSA, and keep learning across the software stack.',
  currently: 'Exploring AI engineering',
  strengths: [
    'Creative + logical thinking',
    'Patience & commitment',
    'Problem solving',
    'Shows up for every event',
  ],
  hobbies: ['Photography', 'Drawing', 'Music', 'Blogging', 'Traveling', 'Gaming'],
};

export const stats = [
  { value: '22', label: 'Years old · Born 24 Oct 2004' },
  { value: '6+', label: 'Projects shipped' },
  { value: '6', label: 'Skill areas' },
  { value: '3', label: 'Leadership roles' },
];

export const education = [
  {
    years: '2022 — 2026',
    title: 'B.Tech, Computer Science Engineering',
    school: "Vignan's Institute of Information Technology",
    meta: 'JNTU-GV',
    score: '8.7',
    scoreLabel: 'CGPA',
    status: 'Final year',
  },
  {
    years: '2020 — 2022',
    title: 'Intermediate — MPC',
    school: 'Sri Chaitanya Junior College',
    meta: 'Board of Intermediate Education, AP',
    score: '90.4%',
    scoreLabel: 'Score',
  },
  {
    years: '2020',
    title: 'Class X',
    school: 'Dr. K K R Gowtham High School',
    meta: 'CBSE',
    score: '78.8%',
    scoreLabel: 'Score',
  },
];

export const skills = [
  { title: 'Design', note: 'Wireframes → hi-fi → prototype', items: ['Figma', 'Framer', 'Canva', 'Prototyping', 'Design systems'] },
  { title: 'Frontend', note: 'Where design becomes product', items: ['JavaScript', 'React.js', 'HTML', 'CSS', 'Tailwind CSS'] },
  { title: 'Coding Languages', note: 'Fundamentals & DSA', items: ['C', 'C++', 'Python', 'Java'] },
  { title: 'Backend & Web', note: 'Enough to ship end-to-end', items: ['Node.js', 'REST APIs', 'Machine Learning (basics)'] },
  { title: 'Databases', note: 'Modelling & queries', items: ['SQL', 'MongoDB', 'PostgreSQL'] },
  { title: 'Tools', note: 'Daily drivers', items: ['VS Code', 'Git', 'DaVinci Resolve', 'CapCut'] },
];

export const process = [
  { step: 'Discover', text: 'Understand the user, the goal and the constraints before a single pixel.' },
  { step: 'Design', text: 'Wireframe, iterate in Figma, and prototype the interactions that matter.' },
  { step: 'Develop', text: 'Build it in React with accessible, responsive, reusable components.' },
  { step: 'Refine', text: 'Test with real people, measure, and polish the details.' },
];

// category must be one of: 'Development' | 'Design' | 'Machine Learning'
// cover: add a screenshot to /public/assets/projects/ and set e.g. '/assets/projects/hopease.png'
export const projects = [
  {
    id: 'hopease',
    title: 'Hopease',
    category: 'Development',
    context: '24-hour hackathon',
    summary: 'Skill-building paths to replace doom-scrolling.',
    description:
      'A full-stack web app built during a 24-hour hackathon to reduce social media addiction. It suggests personalised skill-building paths based on user interests to promote self-growth.',
    highlights: ['Reduces social media addiction', 'Personalised skill-building paths', 'Helps users find hidden talents'],
    tech: ['React.js', 'Next.js', 'Tailwind CSS'],
    link: 'https://hopease.vercel.app/',
    linkLabel: 'Visit live site',
    cover: null,
  },
  {
    id: 'coffee',
    title: 'Coffee Landing Page',
    category: 'Design',
    context: 'UI design · Figma Community',
    summary: 'A brand-led landing page with visual storytelling.',
    description:
      'A landing page for a coffee brand focused on product presentation, an elegant layout and an engaging interface that carries the brand identity through the whole scroll.',
    highlights: ['Modern, aesthetic UI', 'Product showcase & brand identity', 'Visual storytelling across the scroll'],
    tech: ['Figma', 'Desktop design'],
    link: 'https://www.figma.com/community/file/1413904498322621742/coffee-landing-page',
    linkLabel: 'Open in Figma',
    cover: null,
  },
  {
    id: 'bitflex',
    title: 'BitFlex',
    category: 'Development',
    context: 'Productivity toolkit',
    summary: 'Everyday file tools in one clean interface.',
    description:
      'A multifunctional web platform for file conversion, archive extraction and compression, QR codes from links, OCR text extraction and media downloads from public URLs, all in one interface.',
    highlights: ['PDF / DOCX conversion', 'Archive extract & compress', 'QR generation and OCR', 'Media downloads from URLs'],
    tech: ['React.js', 'Node.js', 'FFmpeg', 'HTML5', 'CSS3'],
    link: 'https://github.com/ashrith24',
    linkLabel: 'View on GitHub',
    cover: null,
  },
  {
    id: 'binary-breaker',
    title: 'Binary Breaker',
    category: 'Development',
    context: 'Browser game',
    summary: 'Guess the hidden number in 5 tries, binary-search style.',
    description:
      'A logic game: find a secret number between 1 and 100 in five attempts, with a hint after every guess. Built to make binary search feel like play.',
    highlights: ['Five attempts, live hints', 'Binary-search game logic', 'Sharpens number sense'],
    tech: ['TypeScript', 'JavaScript', 'HTML / CSS'],
    link: 'https://binarybreaker.vercel.app/',
    linkLabel: 'Play it',
    cover: null,
  },
  {
    id: 'movie-search',
    title: 'Movie Search',
    category: 'Development',
    context: 'API integration',
    summary: 'Real-time movie discovery on the TMDB API.',
    description:
      'A dynamic movie search interface with real-time results, a responsive grid, posters with descriptions, and genre-based browsing.',
    highlights: ['Real-time search', 'Responsive grid layout', 'Genre-based categories'],
    tech: ['React.js', 'Tailwind CSS', 'TMDB API'],
    link: 'https://github.com/ashrith24/Movie_Search_Web',
    linkLabel: 'View on GitHub',
    cover: null,
  },
  {
    id: 'breast-cancer',
    title: 'Breast Cancer Cell Detection',
    category: 'Machine Learning',
    context: 'Classification model',
    summary: 'Benign vs malignant classification at 92% accuracy.',
    description:
      'A logistic regression model that classifies breast cancer cells as benign or malignant using a real-world Kaggle dataset, covering preprocessing, feature selection and evaluation.',
    highlights: ['92% model accuracy', 'Feature selection on cell attributes', 'Interpretable results'],
    tech: ['Python', 'scikit-learn', 'Pandas', 'NumPy'],
    link: 'https://colab.research.google.com/drive/1NKwOsX0ktAcBLQoan3Qld7-xT4l0fgt-',
    linkLabel: 'Open notebook',
    cover: null,
  },
];

export const leadership = [
  {
    role: 'UI/UX Lead',
    org: 'Google Developer Groups On Campus — VIIT',
    period: 'Oct 2024 — Sep 2025',
    description:
      'Led community growth through technical workshops, hands-on coding sessions and large hackathons. Designed and built the VIIT GDG club website, created event posters and promotional material, and photographed sessions run by other leads.',
    tags: ['Web design', 'Brand & posters', 'Community'],
    images: [
      { src: '/assets/GDG_UIUX_1.jpg', alt: 'GDG On Campus team at VIIT' },
      { src: '/assets/GDG_UIUX_5.jpg', alt: 'GDG On Campus event group photo' },
      { src: '/assets/GDG_UIUX_3.JPG', alt: 'GDG On Campus group photo' },
      { src: '/assets/GDG_UIUX_2.JPG', alt: 'GDG On Campus event in the auditorium' },
      { src: '/assets/GDG_UIUX_4.jpg', alt: 'Speaking at a GDG event' },
    ],
  },
  {
    role: 'Design team & Volunteer Lead',
    org: 'DevFest Vizag 2024 — GDG Vizag',
    period: 'Dec 2024',
    description:
      'Designed promotional material, visual assets and stage branding for a 500+ attendee developer event. On the day, led the volunteer team, ran backstage operations and speaker transitions, and handled logistics and attendee support.',
    tags: ['Event branding', 'Team lead', 'Operations'],
    images: [
      { src: '/assets/GDG_2.jpg', alt: 'GDG Vizag volunteers and organizers group photo' },
      { src: '/assets/GDG_4.jpg', alt: 'College friends with a GDG Vizag lead and organizer' },
      { src: '/assets/GDG_5.jpg', alt: 'Managing stage equipment during the event' },
      { src: '/assets/GDG_1.jpg', alt: 'College friends volunteering together at the event' },
      { src: '/assets/GDG_6.jpg', alt: 'Closing group photo of all volunteers' },
    ],
  },
  {
    role: 'Volunteer & Participant',
    org: 'IWD Hackathon — Women Techmakers & GDG Vizag',
    period: '24-hour hackathon',
    description:
      'Volunteered at a 24-hour hackathon hosted at VIIT, handling logistics, on-site coordination, photography and attendee support, while competing in the hackathon at the same time.',
    tags: ['Coordination', 'Photography', 'Hackathon'],
    images: [
      { src: '/assets/IWD_1.jpg', alt: 'Meetup to organize the hackathon' },
      { src: '/assets/IWD_2.jpg', alt: 'GDG club members after organizing the event' },
      { src: '/assets/IWD_3.JPG', alt: 'Participating in the hackathon with friends' },
      { src: '/assets/IWD_32.jpg', alt: 'Working with friends during the hackathon' },
      { src: '/assets/IWD_5.jpg', alt: 'Event photography throughout the hackathon' },
    ],
  },
];

// EmailJS — these are the same public IDs your current site uses
export const emailjsConfig = {
  publicKey: 'X4gmPhUMabVMH6pQK',
  serviceId: 'service_ash',
  templateId: 'template_h9h0u49',
};
