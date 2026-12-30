import { motion, useReducedMotion } from 'framer-motion';
import { BsGithub, BsPlay } from 'react-icons/bs';
import ProjectWorld from './ProjectWorld.jsx';

const ProjectCard = ({ project, onOpen, featured = false, index = 0 }) => {
  const reducedMotion = useReducedMotion();
  const animationProps = reducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 34, scale: 0.98 },
        whileInView: { opacity: 1, y: 0, scale: 1 },
        viewport: { once: false, amount: 0.05 },
        transition: { duration: 0.55, delay: (index % 3) * 0.07, ease: [0.2, 0.8, 0.2, 1] },
      };

  return (
    <motion.article
      {...animationProps}
      className={`project-card${featured ? ' project-card-featured' : ''} project-card-${project.visual}`}
    >
      <button
        className="project-open"
        type="button"
        onClick={onOpen}
        aria-label={`Read project details: ${project.title}`}
        aria-haspopup="dialog"
        data-cursor="OPEN BUILD"
      >
        <ProjectWorld visual={project.visual} />
        <div className="project-card-body">
          <div className="project-card-top"><span className="card-label">{featured ? 'Featured project' : project.category}</span><span className="project-arrow">↗</span></div>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <div className="project-card-facts">
            <p><b>Problem</b>{project.problem}</p>
            <p><b>My build</b>{project.build}</p>
            <p><b>Outcome</b>{project.outcome}</p>
          </div>
          <div className="skill-pills">{project.stack.slice(0, 4).map((tech) => <span key={tech}>{tech}</span>)}</div>
          {(project.metrics || (project.metric ? [project.metric] : [])).length > 0 && (
            <div className="project-metric-chips">
              {(project.metrics || [project.metric]).map((metric) => (
                <span key={metric.label}><b>{metric.label}</b> {metric.value}</span>
              ))}
            </div>
          )}
        </div>
      </button>
      <div className="project-links">
        {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" data-cursor="GITHUB"><BsGithub /> Source code</a>}
        {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer" data-cursor="PLAY"><BsPlay /> Live project</a>}
      </div>
    </motion.article>
  );
};

export default ProjectCard;
