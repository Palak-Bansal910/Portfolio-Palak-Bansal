import { useState } from 'react';
import SectionWrapper from '../components/SectionWrapper.jsx';
import { socialLinks } from '../utils/constants.js';
import { FiMail, FiLinkedin, FiGithub, FiCopy, FiMapPin } from 'react-icons/fi';

const Contact = () => {
  const [copyStatus, setCopyStatus] = useState('');
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(socialLinks.email);
      setCopyStatus('Email copied to clipboard.');
    } catch {
      setCopyStatus('Clipboard access is unavailable. Use the email link above.');
    }
  };

  return (
    <SectionWrapper id="contact" title="Let&apos;s connect">
      <div className="contact-layout">
        <div className="contact-lead">
          <p className="display-copy">Let&apos;s build something <span>impactful.</span></p>
          <p className="body-copy">
            I&apos;m pursuing software engineering internship and entry-level opportunities. If you&apos;re working on full-stack products, problem-solving tools, or thoughtful applications of AI, let&apos;s connect.
          </p>
          <div className="contact-cta-row">
            <a href={`mailto:${socialLinks.email}`} className="button button-dark">Say hello <span>↗</span></a>
            <button type="button" className="copy-email-button" onClick={copyEmail}><FiCopy /> Copy email</button>
          </div>
          <p className="copy-status" aria-live="polite">{copyStatus}</p>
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
          <div className="contact-link contact-location">
            <FiMapPin /><span><strong>Location</strong><small>{socialLinks.location}</small></span>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Contact;
