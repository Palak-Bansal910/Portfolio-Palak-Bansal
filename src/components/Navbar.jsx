import { useState } from 'react';
import { navLinks, socialLinks } from '../utils/constants.js';
import useScroll from '../hooks/useScroll.js';
import { FiMenu, FiX } from 'react-icons/fi';

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const activeSection = useScroll(navLinks.map((link) => link.href.replace('#', '')));

  return (
    <header className="site-nav">
      <div className="nav-inner">
        <a href="#home" className="brand-mark" aria-label="Palak Bansal home">
          <span className="brand-dot" /> PB<span className="brand-period">.</span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`nav-link ${
                activeSection === link.href.replace('#', '')
                  ? 'active'
                  : ''
              }`}
            >
              {link.label}
            </a>
          ))}
          <a href={socialLinks.resume} target="_blank" rel="noreferrer" className="nav-resume">Resume <span>↗</span></a>
        </nav>

        <button
          className="menu-button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <FiX size={20} /> : <FiMenu size={20} />}
        </button>
      </div>

      {open && (
        <div className="mobile-menu">
          <div className="mobile-menu-links">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="mobile-link"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href={socialLinks.resume}
              target="_blank"
              rel="noreferrer"
              className="mobile-resume"
              onClick={() => setOpen(false)}
            >
              Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
