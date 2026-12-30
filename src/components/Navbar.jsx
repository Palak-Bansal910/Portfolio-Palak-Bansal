import { useEffect, useMemo, useState } from 'react';
import { navLinks, socialLinks } from '../utils/constants.js';
import useScroll from '../hooks/useScroll.js';
import { FiMenu, FiX } from 'react-icons/fi';

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const sectionIds = useMemo(() => navLinks.map((link) => link.href.slice(1)), []);
  const activeSection = useScroll(sectionIds);

  useEffect(() => {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(scrollable > 0 ? window.scrollY / scrollable : 0);
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  return (
    <header className="site-nav">
      <span className="scroll-progress" style={{ transform: `scaleX(${scrollProgress})` }} />
      <div className="nav-inner">
        <a href="#home" className="brand-mark" aria-label="Palak Bansal home">
          PB<span className="brand-period">.</span><span className="brand-name">Palak Bansal</span>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className={`nav-link${activeSection === link.href.slice(1) ? ' active' : ''}`} aria-label={`${link.label}: ${link.hint}`}>
              {link.label}
              <span className="nav-hint" aria-hidden="true">{link.hint}</span>
            </a>
          ))}
          <a href={socialLinks.resume} target="_blank" rel="noopener noreferrer" className="nav-resume" data-cursor="RESUME">Resume <span>↗</span></a>
        </nav>
        <button
          className="menu-button"
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <FiX size={20} /> : <FiMenu size={20} />}
        </button>
      </div>
      {open && (
        <nav className="mobile-menu" id="mobile-navigation" aria-label="Mobile navigation">
          <div className="mobile-menu-links">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="mobile-link" onClick={() => setOpen(false)}>
                {link.label}
              </a>
            ))}
            <a href={socialLinks.resume} target="_blank" rel="noopener noreferrer" className="mobile-resume" onClick={() => setOpen(false)}>
              Resume
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
