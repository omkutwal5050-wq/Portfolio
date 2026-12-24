import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import ParticleCanvas from './components/ParticleCanvas.jsx';
import PortfolioNavbar from './components/PortfolioNavbar.jsx';
import Preloader from './components/Preloader.jsx';
import ProjectCarousel from './components/ProjectCarousel.jsx';
import portfolioData from './data.js';

gsap.registerPlugin(ScrollTrigger);

const THEME_STORAGE_KEY = 'portfolio-theme-v2';
const whatsappNumber = (portfolioData.profile.phone || '').replace(/\D/g, '');
const contactSocialLinks = [
  ...portfolioData.socialLinks,
  {
    label: 'WhatsApp',
    href: whatsappNumber
      ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hi, I just viewed your portfolio and am interested in working with you.')}`
      : '',
  },
];
const toolkitSymbols = {
  'arduino-ide': '⌁',
  platformio: '◈',
  esp32: '▦',
  'raspberry-pi': 'π',
  mqtt: '↔',
  kicad: '⌗',
  'embedded-c-cpp-toolkit': '</>',
  'pcb-prototyping': '▤',
  react: '⚛',
  nodejs: '⬡',
  express: 'λ',
  mongodb: '◉',
  mlflow: '⌁',
  supabase: '⚡',
  github: '⌘',
  vscode: '▣',
  mysql: '▤',
  python: '🐍',
  cpp: 'C++',
};

function getInitialTheme() {
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === 'dark' ? 'dark' : 'light';
  } catch (error) {
    console.warn('Unable to read the saved portfolio theme.', error);
    return 'light';
  }
}

function SectionHeading({ section }) {
  return (
    <div className="section-heading" data-reveal>
      <span className="section-eyebrow">{section.eyebrow}</span>
      <h2>{section.title}</h2>
      <span className="heading-rule" />
      {section.description && <p>{section.description}</p>}
    </div>
  );
}

function PhotoPlaceholder({ photo, placeholder, label, className = '' }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`photo-placeholder ${loaded ? 'has-photo' : ''} ${className}`}>
      {!loaded && (
        <div className="portrait-silhouette" aria-hidden="true">
          <span className="portrait-head" />
          <span className="portrait-shoulders" />
        </div>
      )}
      {photo && (
        <img
          src={photo}
          alt={loaded ? label : ''}
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(false)}
          aria-hidden={!loaded}
        />
      )}
      {!loaded && !photo && <span className="photo-placeholder-label">{placeholder}</span>}
    </div>
  );
}

function Hero() {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const parallaxX = useSpring(useTransform(pointerX, [-1, 1], [-9, 9]), { stiffness: 90, damping: 22 });
  const parallaxY = useSpring(useTransform(pointerY, [-1, 1], [-7, 7]), { stiffness: 90, damping: 22 });
  function moveScene(event) {
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - bounds.left) / bounds.width) * 2 - 1);
    pointerY.set(((event.clientY - bounds.top) / bounds.height) * 2 - 1);
  }

  function resetScene() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <section className="hero-section" id="home">
      <motion.div
        className="hero-panel"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.12 }}
      >
        <div className="hero-copy">
          <span className="hero-eyebrow"><i />{portfolioData.hero.eyebrow}</span>
          <h1>OM<br />KUTWAL<span className="accent-period">.</span></h1>
          <p className="hero-role">{portfolioData.profile.role} <i>|</i> {portfolioData.profile.descriptor}</p>
          <p className="hero-pitch">{portfolioData.profile.pitch}</p>
          <p className="hero-education">{portfolioData.profile.education}</p>
          <div className="hero-actions">
            <a className="button button-primary" href={portfolioData.hero.primaryAction.href}>
              {portfolioData.hero.primaryAction.label}<span aria-hidden="true">↗</span>
            </a>
            <a className="button button-outline" href={portfolioData.hero.secondaryAction.href}>
              {portfolioData.hero.secondaryAction.label}<span aria-hidden="true">↗</span>
            </a>
          </div>
          <span className="hero-location"><i />{portfolioData.profile.location}</span>
        </div>

        <div className="hero-image-stage" onPointerMove={moveScene} onPointerLeave={resetScene}>
          <motion.div className="hero-visual-inner" style={{ x: parallaxX, y: parallaxY }}>
            <div className="hero-photo-glow" />
            <PhotoPlaceholder
              photo={portfolioData.profile.photo}
              placeholder={portfolioData.profile.photoPlaceholder}
              label={`${portfolioData.profile.name} portrait`}
              className="hero-photo"
            />
            <span className="hero-coordinate">18°31&apos;N&nbsp; 73°51&apos;E</span>
          </motion.div>
        </div>
      </motion.div>
      <span className="hero-scroll-hint"><i /> SCROLL TO EXPLORE</span>
    </section>
  );
}

function StatsBar() {
  return (
    <section className="stats-bar" aria-label="Portfolio statistics">
      {portfolioData.stats.map((stat, index) => (
        <div className="stat-item" data-reveal key={stat.label}>
          <span className="stat-value" data-count={stat.value ?? undefined}>
            {stat.value === null ? '—' : '0'}
          </span>
          <span className="stat-label">{stat.label}</span>
          <span className="stat-placeholder">{stat.value === null ? stat.placeholder : `${stat.value} ${stat.label.toLowerCase()}`}</span>
          {index < portfolioData.stats.length - 1 && <span className="stat-divider" aria-hidden="true" />}
        </div>
      ))}
    </section>
  );
}

function AboutSection() {
  return (
    <section className="content-section about-section" id="about">
      <SectionHeading section={portfolioData.sections.about} />
      <div className="about-grid">
        <motion.div
          className="about-copy glass-panel"
          data-reveal
          whileHover={{ y: -4 }}
          transition={{ duration: 0.25 }}
        >
          <span className="card-kicker">THE PERSON BEHIND THE PIXELS</span>
          <p>{portfolioData.profile.about}</p>
          <div className="about-tags">
            {portfolioData.aboutTags.map((tag) => <span className="about-tag" key={tag}>{tag}</span>)}
          </div>
          <span className="about-signature">OM KUTWAL <i>·</i> {portfolioData.profile.location.toUpperCase()}</span>
        </motion.div>
        <div className="hanging-portrait" data-reveal>
          <span className="portrait-nail" aria-hidden="true" />
          <span className="portrait-string portrait-string-left" aria-hidden="true" />
          <span className="portrait-string portrait-string-right" aria-hidden="true" />
          <div className="portrait-frame-wrap">
            <PhotoPlaceholder
              photo={portfolioData.profile.photo}
              placeholder={portfolioData.profile.photoPlaceholder}
              label={`${portfolioData.profile.name} portrait`}
              className="about-photo"
            />
          </div>
          <span className="portrait-caption">{portfolioData.profile.name.toUpperCase()}</span>
        </div>
      </div>
    </section>
  );
}

const serviceIconPaths = {
  code: <><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" /></>,
  database: <><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v7c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7" /></>,
  layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 16l9 5 9-5" /></>,
  chip: <><rect x="6" y="6" width="12" height="12" rx="2" /><path d="M9 2v4m6-4v4m-6 12v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4M10 10h4v4h-4z" /></>,
  network: <><circle cx="12" cy="5" r="2" /><circle cx="5" cy="18" r="2" /><circle cx="19" cy="18" r="2" /><path d="m11 7-5 9m7-9 5 9M7 18h10" /></>,
};

function ServiceIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {serviceIconPaths[name] || serviceIconPaths.code}
    </svg>
  );
}

function ServicesSection() {
  const serviceGroups = [
    { id: 'software', title: 'SOFTWARE SERVICES' },
    { id: 'hardware', title: 'HARDWARE SERVICES' },
  ];

  return (
    <section className="content-section services-section" id="services">
      <SectionHeading section={portfolioData.sections.services} />
      <div className="service-list">
        {serviceGroups.map((group) => (
          <div className="service-column" key={group.id}>
            <h3 className="service-column-title">{group.title}</h3>
            {portfolioData.services
              .filter((service) => service.category === group.id)
              .map((service, index) => (
                <motion.article
                  className="service-row glass-panel"
                  data-reveal
                  key={service.id}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.22, delay: index * 0.02 }}
                >
                  <span className="service-icon"><ServiceIcon name={service.icon} /></span>
                  <span className="service-copy">
                    <strong>{service.title}</strong>
                  </span>
                </motion.article>
              ))}
          </div>
        ))}
      </div>
    </section>
  );
}

function SkillsSection() {
  return (
    <section className="content-section skills-section" id="skills">
      <SectionHeading section={portfolioData.sections.skills} />
      <div className="skills-grid">
        {portfolioData.skills.map((skill, index) => (
          <article className="skill-card glass-panel" data-reveal key={skill.id}>
            <div className="skill-heading">
              <span className="skill-index">0{index + 1}</span>
              <h3>{skill.name}</h3>
              {skill.level && <span className="skill-level">{skill.level}</span>}
            </div>
            {skill.progress !== null && (
              <>
                <div className="skill-progress-track" role="img" aria-label={`${skill.name} proficiency ${skill.progress}%`}>
                <span
                  className="skill-progress-fill"
                  data-progress={skill.progress}
                  style={{ '--skill-progress': `${Math.max(0, Math.min(skill.progress, 100))}%` }}
                />
                </div>
                <span className="skill-note">{skill.progress}%</span>
              </>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

function ToolkitSection() {
  const [viewportWidth, setViewportWidth] = useState(() => document.documentElement.clientWidth);
  useEffect(() => {
    const updateViewportWidth = () => setViewportWidth(document.documentElement.clientWidth);
    window.addEventListener('resize', updateViewportWidth);
    return () => window.removeEventListener('resize', updateViewportWidth);
  }, []);

  const sectionWidth = viewportWidth <= 680
    ? viewportWidth - 34
    : viewportWidth <= 900 ? viewportWidth - 60 : Math.min(1100, viewportWidth - 48);
  const clusterWidth = viewportWidth <= 680 ? sectionWidth : (sectionWidth - 12) / 2;
  const clusterHeight = 400;
  const badgeMinWidth = viewportWidth <= 680 ? 70 : 86;
  const orbitBadgeWidth = viewportWidth <= 680 ? 100 : 120;
  const badgeHeight = viewportWidth <= 680 ? 34 : 40;
  const maxOrbitRadius = Math.max(0, Math.min(
    clusterWidth / 2 - orbitBadgeWidth / 2 - 14,
    clusterHeight / 2 - badgeHeight / 2 - 14,
  ));
  const toolGroups = portfolioData.toolkitItems.reduce((groups, tool) => {
    const category = tool.category || 'Other';
    let group = groups.find((item) => item.category === category);
    if (!group) {
      group = { category, tools: [] };
      groups.push(group);
    }
    group.tools.push(tool);
    return groups;
  }, []);
  const atoms = toolGroups.map((group) => {
    const toolCount = group.tools.length;
    const orbitCount = Math.min(2, Math.max(1, Math.ceil(toolCount / 6)));
    const toolsPerOrbit = Math.ceil(toolCount / orbitCount);
    const orbitRadii = [
      maxOrbitRadius,
      viewportWidth <= 680 ? 60 : 86,
    ];
    const orbits = Array.from({ length: orbitCount }, (_, orbitIndex) => {
      const tools = group.tools.slice(orbitIndex * toolsPerOrbit, (orbitIndex + 1) * toolsPerOrbit);
      const angleStep = Math.PI * 2 / (orbitIndex === 1 ? toolsPerOrbit : tools.length);
      // Stagger the inner-ring tools into the gaps between the outer-ring tools.
      const phaseOffset = orbitIndex === 1 ? angleStep / 2 : 0;

      return {
        id: `${group.category}-orbit-${orbitIndex}`,
        radius: orbitRadii[orbitIndex],
        tools: tools.map((tool, index) => {
          const angle = phaseOffset + index * angleStep;
          return {
            ...tool,
            x: orbitRadii[orbitIndex] * Math.cos(angle),
            y: orbitRadii[orbitIndex] * Math.sin(angle),
          };
        }),
      };
    });
    const canOrbit = toolCount <= 12 && maxOrbitRadius >= 100;

    return {
      ...group,
      canOrbit,
      orbits,
    };
  });

  return (
    <section className="content-section toolkit-section">
      <SectionHeading section={portfolioData.sections.toolkit} />
      <div className="toolkit-groups" aria-label="Toolkit categories">
        {atoms.map((group) => (
          <div className={`toolkit-cluster${!group.canOrbit ? ' is-static' : ''}`} key={group.category}>
            <h3 className="toolkit-nucleus">{group.category}</h3>
            {!group.canOrbit ? (
              <ul className="toolkit-static-tools" aria-label={`${group.category} tools`}>
                {group.tools.map((tool) => (
                  <li className="toolkit-tool-static" key={tool.id}>
                    <span className="tool-pill">
                      <span className="tool-pill-label">{tool.name}</span>
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              group.orbits.map((orbit, orbitIndex) => (
                <div className="toolkit-orbit-layer" key={orbit.id}>
                  <span
                    className="toolkit-orbit"
                    aria-hidden="true"
                    style={{
                      width: `${orbit.radius * 2}px`,
                      height: `${orbit.radius * 2}px`,
                      animationDelay: `${-orbitIndex * 7}s`,
                    }}
                  />
                  <ul className="toolkit-items" aria-label={`${group.category} orbit ${orbitIndex + 1} tools`}>
                    {orbit.tools.map((tool) => (
                      <li
                        className="toolkit-tool"
                        key={tool.id}
                        style={{
                          '--tool-pill-width': `${badgeMinWidth}px`,
                          left: `calc(50% + ${tool.x}px)`,
                          top: `calc(50% + ${tool.y}px)`,
                        }}
                      >
                        <span className="tool-pill" title={tool.name}>
                          <i aria-hidden="true">{toolkitSymbols[tool.id] || '◇'}</i>
                          <span className="tool-pill-label">{tool.name}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

const socialIcons = {
  GitHub: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 .9a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.51-1.3-1.27-1.65-1.27-1.65-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.67 1.25 3.32.95.1-.74.4-1.25.72-1.54-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.43-2.22 1.16-3-.12-.28-.5-1.42.11-2.96 0 0 .95-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0C17.08 5.53 18 5.83 18 5.83c.62 1.54.23 2.68.12 2.96.72.78 1.15 1.78 1.15 3 0 4.3-2.62 5.23-5.12 5.51.4.35.76 1.03.76 2.08v2.81c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .9Z" />
    </svg>
  ),
  LinkedIn: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5.2 7.2a2.1 2.1 0 1 0 0-4.2 2.1 2.1 0 0 0 0 4.2ZM3.4 8.8H7v12H3.4zM9.3 8.8h3.4v1.6h.1c.5-.9 1.7-1.9 3.5-1.9 3.7 0 4.4 2.4 4.4 5.5v6.8h-3.6v-6c0-1.4 0-3.2-1.9-3.2s-2.2 1.5-2.2 3.1v6.1H9.3z" />
    </svg>
  ),
  Instagram: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.5-3.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z" />
    </svg>
  ),
  WhatsApp: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.3 11.7a8.3 8.3 0 0 1-12.3 7.3l-4.3 1.1 1.2-4.2a8.3 8.3 0 1 1 15.4-4.2Z" />
      <path d="M8.1 7.7c-.3.7-.6 1.5.2 2.8.8 1.3 1.9 2.4 3.3 3.2 1.2.7 2.1.8 2.8.3l.8-.8-2.1-1.4-1 .9a7.8 7.8 0 0 1-2.6-2.6l.9-1-1.4-2.1-.9.7Z" />
    </svg>
  ),
};

function SocialIcon({ name }) {
  return <span className={`social-brand-icon social-brand-icon-${name.toLowerCase()}`}>{socialIcons[name]}</span>;
}

function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  function submitMessage(event) {
    event.preventDefault();
    if (!portfolioData.profile.email) {
      setStatus('Add your Gmail address to the Gmail value in the root .env file.');
      return;
    }
    const subject = encodeURIComponent(`Portfolio message from ${form.name.trim()}`);
    const body = encodeURIComponent(`${form.message.trim()}\n\nFrom: ${form.name.trim()}\nReply to: ${form.email.trim()}`);
    window.location.href = `mailto:${portfolioData.profile.email}?subject=${subject}&body=${body}`;
    setStatus('Your email app should open with a draft. The website does not send or store messages.');
  }

  return (
    <section className="content-section contact-section" id="contact">
      <SectionHeading section={portfolioData.sections.contact} />
      <div className="contact-grid">
        <form className="contact-form glass-panel" onSubmit={submitMessage}>
          <span className="card-kicker">SEND A MESSAGE</span>
          <label>
            <span>YOUR NAME</span>
            <input name="name" autoComplete="name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Your name" required />
          </label>
          <label>
            <span>YOUR EMAIL</span>
            <input name="email" type="email" autoComplete="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="you@example.com" required />
          </label>
          <label>
            <span>YOUR MESSAGE</span>
            <textarea name="message" rows="4" value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} placeholder="Tell me what you have in mind..." required />
          </label>
          <button className="button button-primary" type="submit">PREPARE EMAIL <span aria-hidden="true">↗</span></button>
          <p className="contact-status" role="status">{status || 'This opens your email app; nothing is sent from this page.'}</p>
        </form>
        <aside className="contact-details">
          <span className="card-kicker">FIND ME HERE</span>
          {portfolioData.profile.email
            ? (
              <a className="contact-detail-link" href={`mailto:${portfolioData.profile.email}`}>
                <span>EMAIL</span>
                <strong>
                  <svg className="contact-email-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3.5 7 8.5 6 8.5-6" />
                  </svg>
                  {portfolioData.profile.email}
                </strong>
                <i aria-hidden="true">↗</i>
              </a>
            )
            : (
              <span className="contact-detail-link">
                <span>EMAIL</span><strong>Set Gmail in the root .env file</strong>
              </span>
            )}
          {portfolioData.profile.phone && (
            <a className="contact-detail-link" href={`tel:${portfolioData.profile.phone.replace(/[^\d+]/g, '')}`}>
              <span>PHONE</span><strong>{portfolioData.profile.phone}</strong><i aria-hidden="true">↗</i>
            </a>
          )}
          <div className="social-links" aria-label="Social profiles">
            {contactSocialLinks.map((social) => (
              social.href
                ? (
                  <a className={`social-link social-link-${social.label.toLowerCase()}`} href={social.href} key={social.label} target="_blank" rel="noreferrer">
                    <SocialIcon name={social.label} />
                    <span>{social.label}</span>
                    <i aria-hidden="true">↗</i>
                  </a>
                )
                : (
                  <span className="social-link social-placeholder" key={social.label}>
                    <SocialIcon name={social.label} />
                    <span>{social.label}<small>{social.label === 'WhatsApp' ? 'ADD PHONE IN DATA.JS' : 'SET URL IN .ENV'}</small></span>
                  </span>
                )
            ))}
          </div>
          <span className="contact-location">{portfolioData.profile.location}</span>
          <span className="contact-orbit" aria-hidden="true" />
        </aside>
      </div>
      <div className="closing-quote">
        <span className="closing-quote-kicker">GOOD WORK STARTS WITH A CONVERSATION</span>
        <blockquote>
          “Every great idea starts with a conversation. <em>Let’s make yours happen together.</em>”
        </blockquote>
        <a
          className="button button-primary closing-quote-cta"
          href={portfolioData.profile.email
            ? `mailto:${portfolioData.profile.email}?subject=${encodeURIComponent('Let’s work together')}`
            : '#contact'}
        >
          SO, LET’S WORK TOGETHER <span aria-hidden="true">↗</span>
        </a>
      </div>
      <footer className="site-footer">
        <a className="footer-brand" href="#home">{portfolioData.brand}<span>.</span></a>
        <p>{portfolioData.footer}</p>
        <span>© {new Date().getFullYear()} {portfolioData.profile.name}</span>
      </footer>
    </section>
  );
}

function usePageMotion(enabled) {
  useEffect(() => {
    if (!enabled) return undefined;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return undefined;

    const lenis = new Lenis({ autoRaf: false, smoothWheel: true, lerp: 0.09 });
    const syncScroll = () => ScrollTrigger.update();
    const tick = (time) => lenis.raf(time * 1000);
    lenis.on('scroll', syncScroll);
    gsap.ticker.add(tick);

    const context = gsap.context(() => {
      gsap.utils.toArray('[data-reveal]').forEach((element) => {
        gsap.fromTo(element, { y: 28, opacity: 0 }, {
          y: 0,
          opacity: 1,
          duration: 0.72,
          ease: 'power2.out',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true },
        });
      });

      gsap.utils.toArray('[data-progress]').forEach((element) => {
        gsap.fromTo(element, { scaleX: 0 }, {
          scaleX: 1,
          duration: 1.05,
          ease: 'power2.out',
          scrollTrigger: { trigger: element, start: 'top 90%', once: true },
        });
      });

      gsap.utils.toArray('[data-count]').forEach((element) => {
        const target = Number(element.dataset.count);
        if (!Number.isFinite(target)) return;
        const counter = { value: 0 };
        gsap.to(counter, {
          value: target,
          duration: 1.1,
          ease: 'power1.out',
          snap: { value: 1 },
          onUpdate: () => { element.textContent = Math.round(counter.value).toLocaleString(); },
          scrollTrigger: { trigger: element, start: 'top 90%', once: true },
        });
      });
    });

    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => {
      window.clearTimeout(refresh);
      gsap.ticker.remove(tick);
      lenis.off('scroll', syncScroll);
      lenis.destroy();
      context.revert();
      ScrollTrigger.refresh();
    };
  }, [enabled]);
}

export default function App() {
  const [loading, setLoading] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [theme, setTheme] = useState(getInitialTheme);
  const completeLoading = useCallback(() => setLoading(false), []);
  const toggleTheme = useCallback(() => {
    setTheme((currentTheme) => currentTheme === 'dark' ? 'light' : 'dark');
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#f7f4ef' : '#0b0406');
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (error) {
      console.warn('Unable to save the portfolio theme preference.', error);
    }
  }, [theme]);

  useEffect(() => {
    if (window.location.hash) {
      window.history.replaceState(
        window.history.state,
        '',
        `${window.location.pathname}${window.location.search}`,
      );
    }
    const frame = window.requestAnimationFrame(() => window.scrollTo(0, 0));
    return () => window.cancelAnimationFrame(frame);
  }, []);
  usePageMotion(!loading);

  return (
    <div className="portfolio-app">
      <ParticleCanvas />
      <div className="ambient-glow ambient-glow-top" aria-hidden="true" />
      <div className="ambient-glow ambient-glow-bottom" aria-hidden="true" />
      <PortfolioNavbar
        brand={portfolioData.brand}
        navigation={portfolioData.navigation}
        email={portfolioData.profile.email}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <main>
        <Hero />
        <StatsBar />
        <ServicesSection />
        <section className="content-section projects-section" id="projects">
          <SectionHeading section={portfolioData.sections.projects} />
          <ProjectCarousel projects={portfolioData.projects} />
        </section>
        <SkillsSection />
        <AboutSection />
        <ToolkitSection />
        <ContactSection />
      </main>
      <AnimatePresence>
        {loading && <Preloader words={portfolioData.preloader.words} onComplete={completeLoading} />}
      </AnimatePresence>
    </div>
  );
}
