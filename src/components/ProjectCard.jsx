import { motion } from 'framer-motion';
import { BsGithub, BsPlay } from 'react-icons/bs';

const ProjectCard = ({ project }) => {
  const hasGithub = project.github && project.github !== '#';
  const hasDemo = project.demo && project.demo !== '#';

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="rounded-3xl border border-slate-800 bg-slate-900/90 p-6 shadow-soft backdrop-blur-xl"
    >
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-xl font-semibold text-slate-100">{project.title}</h3>
          <p className="mt-3 text-slate-300">{project.description}</p>
          {project.problem && (
            <p className="mt-4 text-sm leading-6 text-slate-400">
              <span className="font-semibold text-slate-100">Problem solved:</span> {project.problem}
            </p>
          )}
        </div>
        <div className="flex flex-wrap items-start justify-end gap-2 sm:max-w-xs">
          <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs uppercase tracking-[0.22em] text-cyan-300">
            {project.category}
          </span>
          {project.tags?.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-slate-700 bg-slate-950/80 px-3 py-1 text-xs text-slate-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        {hasGithub ? (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-2xl bg-slate-800 px-4 py-2 text-sm text-slate-100 transition hover:bg-cyan-500 hover:text-slate-950"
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
            className="inline-flex items-center gap-2 rounded-2xl border border-slate-700 px-4 py-2 text-sm text-slate-100 transition hover:border-cyan-300 hover:text-cyan-300"
          >
            <BsPlay /> Demo
          </a>
        ) : (
          <span className="inline-flex items-center gap-2 rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-2 text-sm text-slate-500">
            <BsPlay /> Demo coming soon
          </span>
        )}
      </div>
      <div className="mt-5 flex flex-wrap gap-2 text-[0.72rem] uppercase tracking-[0.24em] text-slate-500">
        {project.stack.map((tech) => (
          <span key={tech} className="rounded-full border border-slate-700 bg-slate-950/80 px-2 py-1">
            {tech}
          </span>
        ))}
      </div>
    </motion.article>
  );
};

export default ProjectCard;
