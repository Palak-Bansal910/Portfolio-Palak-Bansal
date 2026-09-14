import SectionWrapper from '../components/SectionWrapper.jsx';
import { socialLinks } from '../utils/constants.js';
import { FiMail, FiLinkedin, FiGithub } from 'react-icons/fi';

const Contact = () => {
  return (
    <SectionWrapper id="contact" title="Let&apos;s connect">
      <div className="contact-layout">
        <div className="contact-lead">
          <p className="display-copy">Let&apos;s build something <span>impactful.</span></p>
          <p className="body-copy">
            I am available for internships, collaborations, and AI-backed product work. If you need a dependable developer for backend systems, AI integrations, cybersecurity-aware features, or full-stack solutions, let&apos;s connect.
          </p>
          <a href={`mailto:${socialLinks.email}`} className="button button-primary">Say hello <span>↗</span></a>
        </div>
        <div className="contact-links">
          <a
            href={`mailto:${socialLinks.email}`}
            className="contact-link"
          >
            <FiMail /><span><strong>Email</strong><small>{socialLinks.email}</small></span><b>↗</b>
          </a>
          <a href={`mailto:${socialLinks.studentEmail}`} className="contact-link">
            <FiMail /><span><strong>University email</strong><small>{socialLinks.studentEmail}</small></span><b>↗</b>
          </a>
          <a
            href={socialLinks.linkedin}
            target="_blank"
            rel="noreferrer"
            className="contact-link"
          >
            <FiLinkedin /><span><strong>LinkedIn</strong><small>Connect professionally</small></span><b>↗</b>
          </a>
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noreferrer"
            className="contact-link"
          >
            <FiGithub /><span><strong>GitHub</strong><small>See what I&apos;m building</small></span><b>↗</b>
          </a>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Contact;
