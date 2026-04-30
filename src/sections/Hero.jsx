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
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Hello, I&apos;m Palak</p>
            <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-slate-100 sm:text-6xl">
              CSE Student | AI & Cybersecurity Enthusiast
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
              Building intelligent systems that solve real-world problems with machine learning, secure backend foundations, and thoughtful automation.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href="#projects"
                className="inline-flex items-center justify-center rounded-3xl bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                Explore projects
              </a>
              <a
                href={`mailto:${socialLinks.email}`}
                className="inline-flex items-center justify-center rounded-3xl border border-slate-700 px-6 py-3 text-sm text-slate-100 transition hover:border-cyan-300 hover:text-cyan-300"
              >
                Contact me
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
