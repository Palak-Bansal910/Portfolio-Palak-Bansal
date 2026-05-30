import { useState } from 'react';
import { navLinks, socialLinks } from '../utils/constants.js';
import useScroll from '../hooks/useScroll.js';
import { FiMenu, FiX } from 'react-icons/fi';

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const activeSection = useScroll(navLinks.map((link) => link.href.replace('#', '')));

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-8">
        <a href="#home" className="text-lg font-semibold tracking-wide text-cyan-300">
          Palak Bansal
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`transition-colors duration-300 ${
                activeSection === link.href.replace('#', '')
                  ? 'text-cyan-300'
                  : 'text-slate-300 hover:text-cyan-300'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href={socialLinks.resume}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
          >
            Resume
          </a>
        </nav>

        <button
          className="inline-flex items-center justify-center rounded-xl border border-slate-700 bg-slate-900/80 p-2 text-slate-200 transition hover:border-cyan-300 hover:text-cyan-300 md:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {open ? <FiX size={20} /> : <FiMenu size={20} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-800 bg-slate-950/95 px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-xl px-3 py-2 text-slate-200 transition hover:bg-slate-900 hover:text-cyan-300"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href={socialLinks.resume}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-slate-700 px-3 py-2 text-slate-200 transition hover:bg-slate-900 hover:text-cyan-300"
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
