import SectionWrapper from '../components/SectionWrapper.jsx';
import { socialLinks } from '../utils/constants.js';
import { FiMail, FiLinkedin, FiGithub } from 'react-icons/fi';

const Contact = () => {
  return (
    <SectionWrapper id="contact" title="Contact">
      <div className="grid gap-6 sm:grid-cols-3">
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
          <p className="text-sm text-slate-400">Connect with me</p>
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
    </SectionWrapper>
  );
};

export default Contact;
