import { socialLinks } from '../utils/constants.js';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="content-width footer-inner">
        <p>© {new Date().getFullYear()} Palak Bansal <span>·</span> Made with curiosity.</p>
        <div className="footer-links">
          <a href={`mailto:${socialLinks.email}`}>{socialLinks.email}</a>
          <a href={socialLinks.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href={socialLinks.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href="#home" className="back-to-top" aria-label="Back to top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
