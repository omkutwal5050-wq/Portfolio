import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

function safeExternalUrl(value) {
  if (!value) return '';
  try {
    const trimmedValue = value.trim();
    const normalizedValue = /^https?:\/\//i.test(trimmedValue)
      ? trimmedValue
      : `https://${trimmedValue}`;
    const url = new URL(normalizedValue);
    return url.protocol === 'https:' ? url.href : '';
  } catch {
    return '';
  }
}

function ProjectActionIcon({ type }) {
  return type === 'github'
    ? (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 .9a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.51-1.3-1.27-1.65-1.27-1.65-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.67 1.25 3.32.95.1-.74.4-1.25.72-1.54-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.43-2.22 1.16-3-.12-.28-.5-1.42.11-2.96 0 0 .95-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0C17.08 5.53 18 5.83 18 5.83c.62 1.54.23 2.68.12 2.96.72.78 1.15 1.78 1.15 3 0 4.3-2.62 5.23-5.12 5.51.4.35.76 1.03.76 2.08v2.81c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .9Z" />
      </svg>
    )
    : (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
      </svg>
    );
}

function ProjectAction({ label, type, url }) {
  const parsedUrl = url ? new URL(url) : null;
  const destination = parsedUrl
    ? `${parsedUrl.host}${parsedUrl.pathname.replace(/\/$/, '')}`
    : `Add ${label.toLowerCase()} URL in src/data.js`;
  const content = (
    <>
      <span className={`detail-link-icon detail-link-icon-${type}`}>
        <ProjectActionIcon type={type} />
      </span>
      <span className="detail-link-copy">
        <strong>{label}</strong>
        <small>{destination}</small>
      </span>
      {url && <i aria-hidden="true">↗</i>}
    </>
  );

  return url
    ? <a className="detail-link-card" href={url} target="_blank" rel="noreferrer" title={url} aria-label={`${label}: ${url}`}>{content}</a>
    : <span className="detail-link-card is-placeholder">{content}</span>;
}

function ProjectDetail({ project, onClose }) {
  const liveUrl = safeExternalUrl(project.liveUrl);
  const githubUrl = safeExternalUrl(project.githubUrl);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <motion.div
      className="project-detail-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      role="presentation"
    >
      <motion.article
        className="project-detail-panel"
        initial={{ opacity: 0, scale: 0.84, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: -16 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-detail-title"
      >
        <button className="detail-close" type="button" onClick={onClose} aria-label="Close project details">×</button>
        <span className="detail-kicker">{project.category || 'PROJECT'} <i>·</i> PROJECT DETAILS</span>
        <h3 id="project-detail-title">{project.title}</h3>
        <p className="detail-description">{project.description || 'Add a verified project description in data.js.'}</p>
        <div className="detail-stack">
          <span className="detail-label">TECH STACK</span>
          {project.technologies?.length ? (
            <div className="detail-tags">
              {project.technologies.map((technology) => <span className="tech-tag" key={technology}>{technology}</span>)}
            </div>
          ) : <p className="detail-placeholder">Add verified technologies to this project in data.js.</p>}
        </div>
        <div className="detail-actions">
          <ProjectAction label="Live project" type="live" url={liveUrl} />
          <ProjectAction label="GitHub" type="github" url={githubUrl} />
        </div>
      </motion.article>
    </motion.div>
  );
}

export default function ProjectCarousel({ projects }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isListView, setIsListView] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const lastWheelNavigation = useRef(0);
  const count = projects.length;

  function move(direction) {
    setActiveIndex((index) => (index + direction + count) % count);
  }

  function handleWheel(event) {
    if (isListView) return;

    const horizontalDelta = Math.abs(event.deltaX) > Math.abs(event.deltaY)
      ? event.deltaX
      : event.shiftKey ? event.deltaY : 0;
    if (Math.abs(horizontalDelta) < 24) return;

    event.preventDefault();
    const now = Date.now();
    if (now - lastWheelNavigation.current < 450) return;
    lastWheelNavigation.current = now;
    move(horizontalDelta > 0 ? 1 : -1);
  }

  useEffect(() => {
    if (isListView || selectedProject || count < 2) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const intervalId = window.setInterval(() => {
      setActiveIndex((index) => (index - 1 + count) % count);
    }, 3000);
    return () => window.clearInterval(intervalId);
  }, [count, isListView, selectedProject]);

  if (!count) {
    return <p className="empty-projects">Add your project entries in <code>src/data.js</code>.</p>;
  }

  return (
    <>
      <div className="carousel-shell">
        <div
          className={`project-carousel${isListView ? ' is-list-view' : ''}`}
          role="region"
          aria-label={isListView ? 'Projects list' : 'Project carousel. Swipe, drag, or use the left and right arrow keys to browse.'}
          tabIndex={0}
          onWheel={handleWheel}
          onKeyDown={(event) => {
            if (isListView) return;
            if (event.key === 'ArrowRight') move(1);
            if (event.key === 'ArrowLeft') move(-1);
          }}
        >
          {projects.map((project, index) => {
            const rawOffset = (index - activeIndex + count) % count;
            const offset = rawOffset > count / 2 ? rawOffset - count : rawOffset;
            const distance = window.innerWidth < 700 ? 218 : 340;

            return (
              <motion.button
                className={`project-card${!isListView && offset === 0 ? ' is-active' : ''}`}
                key={project.id}
                type="button"
                drag={isListView ? false : 'x'}
                dragSnapToOrigin
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.12}
                tabIndex={isListView || Math.abs(offset) <= 1 ? 0 : -1}
                aria-hidden={!isListView && Math.abs(offset) > 1 ? 'true' : undefined}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -48) move(1);
                  if (info.offset.x > 48) move(-1);
                }}
                onClick={() => setSelectedProject(project)}
                style={{
                  transformStyle: 'preserve-3d',
                  backfaceVisibility: 'hidden',
                  pointerEvents: isListView || Math.abs(offset) <= 1 ? 'auto' : 'none',
                }}
                initial={{ opacity: 0, y: 24 }}
                animate={{
                  x: isListView ? 0 : offset * distance,
                  y: isListView || offset === 0 ? 0 : 20,
                  rotateY: isListView ? 0 : offset * 22,
                  scale: isListView || offset === 0 ? 1 : 0.84,
                  opacity: isListView ? 1 : (Math.abs(offset) > 1 ? 0 : (offset === 0 ? 1 : 0.88)),
                  zIndex: isListView ? 0 : count - Math.abs(offset),
                }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                whileHover={!isListView && offset === 0 ? { rotateX: -3, scale: 1.025 } : undefined}
                aria-label={`Open ${project.title} project details`}
                aria-current={!isListView && offset === 0 ? 'true' : undefined}
              >
                <span className="project-art">
                  {project.image
                    ? <img src={project.image} alt="" loading={Math.abs(offset) <= 1 ? 'eager' : 'lazy'} decoding="async" draggable="false" />
                    : <span className="project-art-placeholder"><i>0{index + 1}</i><b>PROJECT<br />VISUAL</b><small>ADD THUMBNAIL</small></span>}
                  <span className="project-art-sheen" />
                </span>
                <span className="project-card-content">
                  <span className="project-card-kicker">{project.category || 'PROJECT'} <i>·</i> {project.placeholder ? 'PLACEHOLDER' : (project.type || 'SOFTWARE')}</span>
                  <strong>{project.title}</strong>
                  <span className="project-card-summary">{project.description}</span>
                  <span className="project-card-open">VIEW DETAILS <i>↗</i></span>
                </span>
              </motion.button>
            );
          })}
        </div>
        <div className="carousel-controls">
          {!isListView && (
            <>
              <button type="button" aria-label="Previous project" onClick={() => move(-1)}>←</button>
              <span>{String(activeIndex + 1).padStart(2, '0')} <i>/</i> {String(count).padStart(2, '0')}</span>
              <button type="button" aria-label="Next project" onClick={() => move(1)}>→</button>
            </>
          )}
          <button
            className="project-view-toggle"
            type="button"
            aria-label={isListView ? 'Switch to carousel view' : 'Switch to list view'}
            aria-pressed={isListView}
            title={isListView ? 'Switch to carousel view' : 'Switch to list view'}
            onClick={() => setIsListView((current) => !current)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
      <AnimatePresence>
        {selectedProject && (
          <ProjectDetail project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </>
  );
}
