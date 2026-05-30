import { socialLinks } from '../utils/constants.js';

const Footer = () => {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 text-center text-sm text-slate-400 sm:px-8 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Palak Bansal. AI, full-stack, and cybersecurity-focused engineering.</p>
        <div className="flex items-center justify-center gap-4">
          <a href={`mailto:${socialLinks.email}`} className="hover:text-cyan-300">
            {socialLinks.email}
          </a>
          <span className="text-slate-600">|</span>
          <a href={socialLinks.github} target="_blank" rel="noreferrer" className="hover:text-cyan-300">
            GitHub
          </a>
          <span className="text-slate-600">|</span>
          <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" className="hover:text-cyan-300">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
