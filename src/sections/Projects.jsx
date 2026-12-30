import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { BsGithub, BsPlay } from 'react-icons/bs';
import { FiX } from 'react-icons/fi';
import SectionWrapper from '../components/SectionWrapper.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import projects from '../data/projects.js';

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const reducedMotion = useReducedMotion();
  const dialogRef = useRef(null);
  const categories = useMemo(() => ['All', ...new Set(projects.map((project) => project.category))], []);
  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter((project) => project.category === activeCategory);
  const featuredProjects = filteredProjects.filter((project) => project.featured);
  const moreProjects = filteredProjects.filter((project) => !project.featured);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.querySelector('.modal-close')?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusable = [...dialogRef.current.querySelectorAll('a[href], button:not([disabled])')];
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus?.();
    };
  }, [selectedProject]);

  return (
    <SectionWrapper id="projects" title="Selected work">
      <div className="projects-heading">
        <div><p className="section-eyebrow">MY BUILDS / SELECT A LEVEL</p><p className="display-copy">Different problems.<br /><em>Different worlds.</em></p></div>
        <p className="body-copy">Open a build for the technical choices, but the project, problem, stack, and links are all visible up front.</p>
      </div>
      <div className="project-filters" aria-label="Filter projects">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={`filter-button${activeCategory === category ? ' selected' : ''}`}
            onClick={() => setActiveCategory(category)}
            aria-pressed={activeCategory === category}
          >
            {category}
          </button>
        ))}
      </div>
      {featuredProjects.length > 0 && (
        <div className="featured-projects">
          <div className="project-group-heading"><span>01</span><h2>Featured work</h2><i /></div>
          <div className="featured-grid">
            {featuredProjects.map((project, index) => (
              <ProjectCard key={project.title} project={project} featured index={index} onOpen={() => setSelectedProject(project)} />
            ))}
          </div>
        </div>
      )}
      {moreProjects.length > 0 && (
        <div className="more-projects">
          <div className="project-group-heading"><span>02</span><h2>More experiments & builds</h2><i /></div>
          <div className="more-projects-grid">
            {moreProjects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index + featuredProjects.length} onOpen={() => setSelectedProject(project)} />
            ))}
          </div>
        </div>
      )}
      <AnimatePresence>
      {selectedProject && (
        <motion.div
          className="modal-backdrop"
          onMouseDown={(event) => event.target === event.currentTarget && setSelectedProject(null)}
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.18 }}
        >
          <motion.section
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-title"
            ref={dialogRef}
            initial={reducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, scale: 0.98, y: 8 }}
            transition={{ duration: reducedMotion ? 0 : 0.22 }}
          >
            <button className="modal-close" type="button" onClick={() => setSelectedProject(null)} aria-label="Close project details"><FiX /></button>
            <p className="card-label">LEVEL SELECTED / {selectedProject.category}</p>
            <h2 id="project-title">{selectedProject.title}</h2>
            <p className="modal-description">{selectedProject.description}</p>
            <div className="modal-section"><strong>Problem</strong><p>{selectedProject.problem}</p></div>
            <div className="modal-section"><strong>My build</strong><p>{selectedProject.build}</p></div>
            <div className="modal-section"><strong>Technical notes</strong><p>{selectedProject.engineering}</p></div>
            <div className="modal-section"><strong>Outcome</strong><p>{selectedProject.outcome}</p></div>
            {(selectedProject.metrics || (selectedProject.metric ? [selectedProject.metric] : [])).length > 0 && (
              <div className="detail-metrics">
                {(selectedProject.metrics || [selectedProject.metric]).map((metric) => (
                  <div className="detail-metric" key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>
                ))}
              </div>
            )}
            <div className="skill-pills">{selectedProject.stack.map((tech) => <span key={tech}>{tech}</span>)}</div>
            <div className="modal-actions">
              {selectedProject.github && <a className="button button-game-dark" href={selectedProject.github} target="_blank" rel="noopener noreferrer"><BsGithub /> Source code ↗</a>}
              {selectedProject.demo && <a className="button button-game-light" href={selectedProject.demo} target="_blank" rel="noopener noreferrer"><BsPlay /> Live project ↗</a>}
            </div>
          </motion.section>
        </motion.div>
      )}
      </AnimatePresence>
    </SectionWrapper>
  );
};

export default Projects;
