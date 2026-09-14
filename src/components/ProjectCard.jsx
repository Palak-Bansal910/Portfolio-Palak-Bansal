import { motion } from 'framer-motion';
import { BsGithub, BsPlay } from 'react-icons/bs';

const ProjectCard = ({ project, onOpen }) => {
  const hasGithub = project.github && project.github !== '#';
  const hasDemo = project.demo && project.demo !== '#';

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="project-card"
      onClick={onOpen}
      tabIndex="0"
      onKeyDown={(event) => event.key === 'Enter' && onOpen()}
    >
      <div className={`project-art art-${project.title.toLowerCase().replace(/[^a-z]+/g, '-').slice(0, 12)}`}>
        <span className="art-index">0{project.title.length % 7 + 1}</span><span className="art-label">{project.category}</span><div className="art-window"><i /><i /><i /><b>{project.title}</b></div>
      </div>
      <div className="project-card-body">
        <div className="project-card-top"><span className="card-label">{project.category}</span><span className="project-arrow">↗</span></div>
        <h3>{project.title}</h3><p>{project.description}</p>
        <div className="skill-pills">{project.stack.slice(0, 4).map((tech) => <span key={tech}>{tech}</span>)}</div>
      </div>
      <div className="project-links">
        {hasGithub ? (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="project-link"
            onClick={(event) => event.stopPropagation()}
          >
            <BsGithub /> GitHub
          </a>
        ) : (
          <span className="inline-flex items-center gap-2 rounded-2xl border border-slate-700 bg-slate-900/70 px-4 py-2 text-sm text-slate-500">
            <BsGithub /> GitHub coming soon
          </span>
        )}
        {hasDemo ? (
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="project-link"
            onClick={(event) => event.stopPropagation()}
          >
            <BsPlay /> Demo
          </a>
        ) : (
          <span className="inline-flex items-center gap-2 rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-2 text-sm text-slate-500">
            <BsPlay /> Demo coming soon
          </span>
        )}
      </div>
    </motion.article>
  );
};

export default ProjectCard;
