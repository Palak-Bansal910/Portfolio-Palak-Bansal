import SectionWrapper from '../components/SectionWrapper.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import projects from '../data/projects.js';

const Projects = () => {
  return (
    <SectionWrapper id="projects" title="Projects">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Projects;
