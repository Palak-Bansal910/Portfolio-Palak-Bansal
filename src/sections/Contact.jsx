import SectionWrapper from '../components/SectionWrapper.jsx';
import { socialLinks } from '../utils/constants.js';
import { FiMail, FiLinkedin, FiGithub } from 'react-icons/fi';

const Contact = () => {
  return (
    <SectionWrapper id="contact" title="Contact">
      <div className="grid gap-6 lg:grid-cols-[1.3fr_0.9fr]">
        <div className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-8 shadow-soft backdrop-blur-xl sm:p-10">
          <h2 className="text-2xl font-semibold text-slate-100">Let&apos;s build something meaningful.</h2>
          <p className="mt-4 text-slate-300">
            I am available for internships, collaborations, and AI-backed product work. If you need a dependable developer for backend systems, AI integrations, cybersecurity-aware features, or full-stack solutions, let&apos;s connect.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={`mailto:${socialLinks.email}`}
              className="inline-flex items-center justify-center rounded-3xl bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              Email me
            </a>
            <a
              href={socialLinks.resume}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-3xl border border-slate-700 px-6 py-3 text-sm text-slate-100 transition hover:border-cyan-300 hover:text-cyan-300"
            >
              Download resume
            </a>
          </div>
        </div>
        <div className="grid gap-4">
          <a
            href={`mailto:${socialLinks.email}`}
            className="group rounded-3xl border border-slate-800 bg-slate-900/90 p-6 text-center transition hover:border-cyan-300 hover:bg-slate-950"
          >
            <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-300 transition group-hover:bg-cyan-500/20">
              <FiMail size={24} />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-slate-100">Email</h3>
            <p className="text-sm text-slate-400">{socialLinks.email}</p>
          </a>
          <a
            href={socialLinks.linkedin}
            target="_blank"
            rel="noreferrer"
            className="group rounded-3xl border border-slate-800 bg-slate-900/90 p-6 text-center transition hover:border-cyan-300 hover:bg-slate-950"
          >
            <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-300 transition group-hover:bg-cyan-500/20">
              <FiLinkedin size={24} />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-slate-100">LinkedIn</h3>
            <p className="text-sm text-slate-400">Connect on LinkedIn</p>
          </a>
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noreferrer"
            className="group rounded-3xl border border-slate-800 bg-slate-900/90 p-6 text-center transition hover:border-cyan-300 hover:bg-slate-950"
          >
            <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-300 transition group-hover:bg-cyan-500/20">
              <FiGithub size={24} />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-slate-100">GitHub</h3>
            <p className="text-sm text-slate-400">View my work</p>
          </a>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Contact;
