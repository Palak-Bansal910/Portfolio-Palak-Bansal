import { useMemo, useState } from 'react';
import SectionWrapper from '../components/SectionWrapper.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import projects from '../data/projects.js';

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = useMemo(
    () => ['All', ...new Set(projects.map((project) => project.category))],
    []
  );

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <SectionWrapper id="projects" title="Selected work">
      <div className="projects-heading"><div><p className="display-copy">Built with purpose, <span>not just polish.</span></p></div><p className="body-copy">A selection of AI, data, and full-stack work focused on real-world problems.</p></div>
      <div className="project-filters">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={`filter-button ${
              activeCategory === category
                ? 'selected'
                : ''
            }`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="projects-grid">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.title} project={project} onOpen={() => setSelectedProject(project)} />
        ))}
      </div>
      {selectedProject && (
        <div className="modal-backdrop" role="presentation" onClick={() => setSelectedProject(null)}>
          <div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-title" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedProject(null)} aria-label="Close project details">×</button>
            <p className="card-label">{selectedProject.category}</p><h2 id="project-title">{selectedProject.title}</h2>
            <p className="body-copy">{selectedProject.description}</p>
            <div className="modal-section"><strong>Problem solved</strong><p>{selectedProject.problem}</p></div>
            <div className="skill-pills">{selectedProject.stack.map((tech) => <span key={tech}>{tech}</span>)}</div>
            <div className="hero-actions">
              {selectedProject.github !== '#' && <a className="button button-primary" href={selectedProject.github} target="_blank" rel="noreferrer">View on GitHub ↗</a>}
              {selectedProject.demo !== '#' && <a className="button button-ghost" href={selectedProject.demo} target="_blank" rel="noreferrer">Open demo ↗</a>}
            </div>
          </div>
        </div>
      )}
    </SectionWrapper>
  );
};

export default Projects;
