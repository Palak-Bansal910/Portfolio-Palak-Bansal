import { socialLinks } from '../utils/constants.js';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="content-width footer-inner">
        <p>© {new Date().getFullYear()} Palak Bansal. Software engineering, AI, and data.</p>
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
