const skills = [
  { id: 'frontend', name: 'Frontend Development', level: '', progress: null },
  { id: 'Backend Development', name: 'Backend Development', level: '', progress: null },
  { id: 'Data Management', name: 'Data Management', level: '', progress: null },
  { id: 'File Handling', name: 'File Handling', level: '', progress: null },
  { id: 'hardware-prototyping', name: 'Hardware Prototyping', level: '', progress: null },
  { id: 'iot-integration', name: 'IoT Integration', level: '', progress: null },
  { id: 'firmware-development', name: 'Firmware Development', level: '', progress: null },
  { id: 'embedded-c-cpp', name: 'Embedded C/C++', level: '', progress: null },
  { id: 'arduino-sketches', name: 'Sketch Development', level: '', progress: null },
  { id: 'esp32-development', name: 'ESP32 Development', level: '', progress: null },
  { id: 'iot-protocols', name: 'IoT Protocols (MQTT, HTTP)', level: '', progress: null },
  { id: 'pcb-design', name: 'PCB Design', level: '', progress: null },
];

const toolkitItems = [
  { id: 'pcb-prototyping', name: 'PCB Prototyping', category: 'Hardware & IoT' },
  { id: 'platformio', name: 'PlatformIO', category: 'Hardware & IoT' },
  { id: 'embedded-c-cpp-toolkit', name: 'Embedded C/C++', category: 'Hardware & IoT' },
  { id: 'raspberry-pi', name: 'Raspberry Pi', category: 'Hardware & IoT' },
  { id: 'mqtt', name: 'MQTT', category: 'Hardware & IoT' },
  { id: 'kicad', name: 'KiCad', category: 'Hardware & IoT' },
  { id: 'esp32', name: 'ESP32', category: 'Hardware & IoT' },
  { id: 'arduino-ide', name: 'Arduino IDE', category: 'Hardware & IoT' },
  { id: 'react', name: 'React', category: 'Software' },
  { id: 'nodejs', name: 'Node.js', category: 'Software' },
  { id: 'express', name: 'Express', category: 'Software' },
  { id: 'mongodb', name: 'MongoDB', category: 'Software' },
  { id: 'mlflow', name: 'MLflow', category: 'Software' },
  { id: 'supabase', name: 'Supabase', category: 'Software' },
  { id: 'github', name: 'GitHub', category: 'Software' },
  { id: 'vscode', name: 'VS Code', category: 'Software' },
  { id: 'mysql', name: 'MySQL', category: 'Software' },
  { id: 'python', name: 'Python', category: 'Software' },
  { id: 'cpp', name: 'C++', category: 'Software' },
];

function safeExternalUrl(value) {
  if (!value) return '';
  try {
    const url = new URL(value);
    return url.protocol === 'https:' ? url.href : '';
  } catch {
    return '';
  }
}

const portfolioData = {
  brand: 'OM KUTWAL',
  preloader: {
    words: ['EVERY', 'LINE', 'BUILDS', 'REAL', 'IMPACT.'],
  },
  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],
  profile: {
    name: 'Om Kutwal',
    role: 'Full Stack Developer',
    descriptor: 'IOT Engineer',
    education: 'Second-year B.Tech CSE student at MIT-ADT University',
    location: 'Pune, India',
    pitch: 'Building thoughtful digital experiences, one line at a time.',
    about:
      'I’m Om, a full-stack developer and second-year B.Tech CSE student at MIT-ADT University. I enjoy turning ideas into clear, useful digital experiences and learning by building.',
    photo: '/me.png',
    photoPlaceholder: 'Add your cut-out photo at public/me.png',
    email: import.meta.env.VITE_GMAIL || import.meta.env.VITE_CONTACT_EMAIL || 'omkutwal5050@gmail.com',
    phone: '+91 9623568551',
  },
  hero: {
    eyebrow: 'FULL STACK DEVELOPER · PUNE, INDIA',
    primaryAction: { label: 'View My Work', href: '#projects' },
    secondaryAction: { label: 'Get in Touch', href: '#contact' },
  },
  stats: [
    { label: 'Projects', value: null, placeholder: 'Add a verified count' },
    { label: 'Services', value: null, placeholder: 'Add a verified count' },
    { label: 'Tools', value: null, placeholder: 'Add a verified count' },
  ],
  sections: {
    projects: {
      eyebrow: 'SELECTED WORK',
      title: 'PROJECTS.',
      description: 'View what I’ve built and contributed to.',
    },
    about: {
      eyebrow: 'A LITTLE ABOUT ME',
      title: 'ABOUT OM.',
      note: 'Full-stack developer · Computer science student · Curious by default',
    },
    services: {
      eyebrow: 'WHAT I CAN HELP WITH',
      title: 'SERVICES.',
    },
    skills: {
      eyebrow: 'WHAT I WORK WITH',
      title: 'SKILLS.',
      description: 'Embedded systems, IoT, hardware prototyping, and full-stack development.',
    },
    toolkit: {
      eyebrow: 'THE TOOLS BEHIND THE WORK',
      title: 'MY TOOLKIT.',
    },
    contact: {
      eyebrow: 'LET’S TALK',
      title: 'CONTACT.',
      description: 'Have an idea or want to say hello? Send me a message.',
    },
  },
  projects: [
    {
      id: 'project-placeholder-1',
      title: 'TUNEBOX',
      category: 'MUSIC STREAMING PLATFORM',
      description: 'TuneBox is a full-stack music streaming platform built with the MERN stack. Its responsive interface brings featured tracks, genre browsing, and playback controls together in one place, making it easy to discover and enjoy music.',
      technologies: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Vercel', 'Render'],
      image: '/Tuneboximage.png',
      liveUrl: 'tune-box-omega.vercel.app',
      githubUrl: 'https://github.com/omkutwal5050-wq/TuneBox',
      type: 'SOFTWARE',
      placeholder: false,
    },
    {
      id: 'project-placeholder-2',
      title: 'FALCON',
      category: 'BURN-IN TESTING PLATFORM',
      description: 'Falcon is an automated, LLM-powered software platform for burn-in testing in the space-mission domain. Designed for DRDO-focused applications, it uses a trained language model to support long-duration testing workflows for mission systems.',
      technologies: ['JavaScript', 'Python', 'Arduino'],
      image: '/Falconimage.png',
      liveUrl: 'falcon-one-theta.vercel.app',
      githubUrl: 'https://github.com/omkutwal5050-wq/Falcon',
      type: 'HYBRID',
      placeholder: false,
    },
    {
      id: 'project-placeholder-3',
      title: 'PLANTCARE',
      category: 'IOT-BASED PLANT MONITOR',
      description: 'Plantcare is a IOT based moonitoring system which analysis plant condition and gives real time data',
      technologies: ['bylnk','Arduino IDE'],
      image: '/Plantcare.jpeg',
      liveUrl: '',
      githubUrl: '',
      type: 'HARDWARE',
      placeholder: false,
    },/*
    {
      id: 'project-placeholder-4',
      title: 'Project title placeholder',
      category: 'PROJECT PLACEHOLDER',
      description: 'Add a verified project description and its technology stack.',
      technologies: [],
      image: '',
      liveUrl: '',
      githubUrl: '',
      type: 'HARDWARE',
      placeholder: false,
    },*/
  ],
  aboutTags: ['Full Stack Development', 'UI/UX', 'Computer Science'],
  services: [
    {
      id: 'hardware-prototyping',
      category: 'hardware',
      icon: 'chip',
      title: 'Hardware Prototyping',
    },
    {
      id: 'iot-integration',
      category: 'hardware',
      icon: 'network',
      title: 'IoT Integration',
    },
    {
      id: 'firmware-arduino-sketch-development',
      category: 'hardware',
      icon: 'code',
      title: 'Firmware & Arduino Sketch Development',
    },
    {
      id: 'full-stack-development',
      category: 'software',
      icon: 'code',
      title: 'Full-Stack Development',
    },
    {
      id: 'database-administration',
      category: 'software',
      icon: 'database',
      title: 'Database Administration',
    },
    {
      id: 'custom-mvp-development',
      category: 'software',
      icon: 'layers',
      title: 'Custom MVP Development',
    },
  ],
  skills,
  toolkitItems,
  socialLinks: [
    { label: 'GitHub', href: safeExternalUrl(import.meta.env.VITE_GITHUB_URL) },
    { label: 'LinkedIn', href: safeExternalUrl(import.meta.env.VITE_LINKEDIN_URL) },
    { label: 'Instagram', href: safeExternalUrl(import.meta.env.VITE_INSTAGRAM_URL) },
  ],
  footer: 'Designed and built with intention.',
};

export default portfolioData;
