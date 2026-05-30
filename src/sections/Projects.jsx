import { useMemo, useState } from 'react';
import SectionWrapper from '../components/SectionWrapper.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import projects from '../data/projects.js';

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = useMemo(
    () => ['All', ...new Set(projects.map((project) => project.category))],
    []
  );

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <SectionWrapper id="projects" title="Projects">
      <div className="mb-8 flex flex-wrap items-center gap-3">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              activeCategory === category
                ? 'bg-cyan-400 text-slate-950'
                : 'border border-slate-700 text-slate-300 hover:border-cyan-300 hover:text-cyan-200'
            }`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="grid gap-6 xl:grid-cols-3 lg:grid-cols-2">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Projects;
