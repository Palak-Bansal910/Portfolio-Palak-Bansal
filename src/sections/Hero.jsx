import { motion } from 'framer-motion';
import { socialLinks } from '../utils/constants.js';

const Hero = () => {
  return (
    <section id="home" className="relative overflow-hidden py-24">
      <div className="absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-cyan-500/20 to-transparent" />
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-10 shadow-soft backdrop-blur-xl sm:p-14">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="space-y-8"
          >
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">
              Computer Science Engineering Student
            </p>
            <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-slate-100 sm:text-6xl">
              Building AI-driven full-stack systems, secure backend services, and automation tools for real-world impact.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
              I combine AI, backend development, cybersecurity thinking, and hackathon energy to build practical products that solve real problems.
            </p>
            <div className="grid gap-4 sm:auto-cols-auto sm:grid-flow-col sm:justify-start">
              <a
                href="#projects"
                className="inline-flex items-center justify-center rounded-3xl bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                View projects
              </a>
              <a
                href={`mailto:${socialLinks.email}`}
                className="inline-flex items-center justify-center rounded-3xl border border-slate-700 px-6 py-3 text-sm text-slate-100 transition hover:border-cyan-300 hover:text-cyan-300"
              >
                Contact me
              </a>
              <a
                href={socialLinks.resume}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-3xl border border-cyan-500/30 bg-slate-950/90 px-6 py-3 text-sm text-cyan-300 transition hover:border-cyan-300 hover:bg-slate-900"
              >
                Download resume
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
