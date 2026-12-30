import { useEffect, useRef } from 'react';
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { BsGithub, BsLinkedin } from 'react-icons/bs';
import { FiArrowUpRight, FiDownload } from 'react-icons/fi';
import { socialLinks } from '../utils/constants.js';
import portfolioStats from '../data/portfolioStats.js';

const AnimatedValue = ({ value }) => {
  const ref = useRef(null);
  const count = useMotionValue(0);
  const rounded = useTransform(count, (current) => Math.round(current));
  const inView = useInView(ref, { once: true, amount: 0.65 });
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!inView) return undefined;
    const controls = animate(count, value, { duration: reducedMotion ? 0 : 1, ease: 'easeOut' });
    return () => controls.stop();
  }, [count, inView, reducedMotion, value]);

  return <motion.span ref={ref}>{rounded}</motion.span>;
};

const Stats = () => (
  <section id="snapshot" className="snapshot-section" aria-labelledby="snapshot-title">
    <div className="content-width">
      <div className="snapshot-topline">
        <div><p className="section-eyebrow">01 / Recruiter quick-load</p><h2 id="snapshot-title">The quick <em>download.</em></h2></div>
        <div className="snapshot-actions">
          <a className="snapshot-link" href={socialLinks.resume} target="_blank" rel="noreferrer" data-cursor="RESUME">Resume <FiDownload /></a>
          <a className="snapshot-social" href={socialLinks.github} target="_blank" rel="noreferrer" aria-label="GitHub" data-cursor="GITHUB"><BsGithub /></a>
          <a className="snapshot-social" href={socialLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" data-cursor="LINKEDIN"><BsLinkedin /></a>
        </div>
      </div>
      <div className="snapshot-main">
        <div className="snapshot-facts">
          <article className="snapshot-fact fact-education"><span>EDUCATION</span><strong>B.Tech · Computer Science & Applied Mathematics</strong><small>VIPS Technical Campus, GGSIPU · 2024–2028</small></article>
          <article className="snapshot-fact fact-focus"><span>FOCUS / SEEKING</span><strong>Software engineering internship</strong><small>Full-stack development · problem solving</small></article>
          <article className="snapshot-fact fact-languages"><span>CORE LANGUAGES</span><strong>C++ · Python · C · JavaScript</strong><small>Programming & foundations</small></article>
          <article className="snapshot-fact fact-stack"><span>BUILD STACK</span><strong>React · Node.js · Express · MongoDB</strong><small>REST APIs · Git · Docker</small></article>
          <article className="snapshot-fact fact-awards"><span>HIGHLIGHTS</span><strong>SkyHack 8th · Cohort 2nd · Innovex 2nd</strong><small>Top 10 finalist · two second-place finishes</small></article>
        </div>
        <div className="snapshot-scoreboard" aria-label="Portfolio metrics">
          <span className="scoreboard-caption">IN THIS WORLD</span>
          {portfolioStats.map((stat, index) => (
            <article className={`scoreboard-item scoreboard-${stat.accent}`} key={stat.label}>
              <span className="scoreboard-index">0{index + 1}</span>
              <strong><AnimatedValue value={stat.value} /></strong>
              <span className="scoreboard-label">{stat.label}</span>
              <small>{stat.note}</small>
            </article>
          ))}
          <a className="scoreboard-project-link" href="#projects">Jump to projects <FiArrowUpRight /></a>
        </div>
      </div>
    </div>
  </section>
);

export default Stats;
