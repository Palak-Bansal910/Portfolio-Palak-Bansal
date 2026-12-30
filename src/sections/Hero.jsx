import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FiArrowDown, FiArrowUpRight, FiMapPin } from 'react-icons/fi';
import { BsGithub, BsLinkedin } from 'react-icons/bs';
import { socialLinks } from '../utils/constants.js';
import HeroWorld from '../components/HeroWorld.jsx';
import MagneticLink from '../components/MagneticLink.jsx';

const identities = ['Software developer.', 'Problem solver.', 'Curious builder.'];

const Hero = () => {
  const [identityIndex, setIdentityIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return undefined;
    const timer = window.setInterval(() => {
      setIdentityIndex((current) => (current + 1) % identities.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  return (
    <section id="home" className="hero-section">
      <div className="hero-backdrop" aria-hidden="true">
        <span className="world-grid" />
        <span className="world-sun" />
        <span className="float-cube cube-one" />
        <span className="float-cube cube-two" />
        <span className="float-cube cube-three" />
      </div>
      <div className="content-width hero-content">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 28 }}
          animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
          className="hero-copy"
        >
          <p className="eyebrow"><span className="status-dot" /> Seeking software engineering internships</p>
          <p className="hero-intro">PLAYER ONE / PALAK BANSAL</p>
          <h1 className="hero-heading">
            <span>Building</span>
            <span>digital</span>
            <span className="hero-heading-last">worlds<span className="hero-period">.</span></span>
          </h1>
          <div className="hero-identity" aria-live="off">
            <span className="identity-slash">PALAK BANSAL /</span>
            <AnimatePresence mode="wait" initial={false}>
              <motion.strong
                key={reducedMotion ? 'Software developer.' : identities[identityIndex]}
                initial={reducedMotion ? false : { opacity: 0, y: 16, rotate: -2 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -12, rotate: 2 }}
                transition={{ duration: 0.25 }}
              >
                {reducedMotion ? 'Software developer.' : identities[identityIndex]}
              </motion.strong>
            </AnimatePresence>
          </div>
          <p className="hero-description">
            Computer Science & Applied Mathematics student building full-stack software,
            exploring technology, and turning curious ideas into working products.
          </p>
          <div className="hero-actions">
            <MagneticLink href="#projects" className="button button-primary" data-cursor="EXPLORE">Explore my builds <FiArrowUpRight /></MagneticLink>
            <MagneticLink href={socialLinks.resume} target="_blank" rel="noreferrer" className="button button-resume" data-cursor="RESUME">Resume <FiArrowDown /></MagneticLink>
            <MagneticLink href="#contact" className="hero-contact-link" data-cursor="SAY HI">Say hello <FiArrowUpRight /></MagneticLink>
          </div>
          <div className="hero-tech-strip" aria-label="Core programming and development technologies">
            <span>C++</span><i>·</i><span>Python</span><i>·</i><span>JavaScript</span><i>·</i><span>React</span><i>·</i><span>Node.js</span>
          </div>
          <div className="hero-meta">
            <span><FiMapPin /> Gurgaon, Haryana, India</span>
            <span className="meta-divider" />
            <span>VIPS · GGSIPU · 2024—2028</span>
            <a href={socialLinks.github} target="_blank" rel="noreferrer" aria-label="GitHub" data-cursor="GITHUB"><BsGithub /></a>
            <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" data-cursor="LINKEDIN"><BsLinkedin /></a>
          </div>
        </motion.div>
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.9, rotate: 2 }}
          animate={reducedMotion ? undefined : { opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.2, 0.8, 0.2, 1] }}
          className="hero-visual"
        >
          <span className="scene-stamp stamp-top">SPAWN POINT <b>✳</b></span>
          <HeroWorld />
          <span className="scene-stamp stamp-bottom">CSAM / CLASS OF 2028</span>
          <div className="mini-quest"><span className="quest-pip" /> CURRENT QUEST<strong>Software engineering internship</strong></div>
        </motion.div>
      </div>
      <a className="scroll-cue" href="#snapshot"><span>Scroll to load profile</span><FiArrowDown /></a>
    </section>
  );
};

export default Hero;
