import { motion } from 'framer-motion';
import { socialLinks } from '../utils/constants.js';
import { FiArrowDown, FiArrowUpRight, FiMapPin } from 'react-icons/fi';
import profilePhoto from '../../my_photograph/Palak_Bansal.jpeg';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-grid" />
      <div className="content-width hero-content">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="hero-copy"
        >
          <p className="eyebrow"><span className="status-dot" /> Available for internships & collaborations</p>
          <p className="hero-intro">Hello, I&apos;m</p>
          <h1>Palak <em>Bansal</em></h1>
          <h2>Computer Science & Applied Mathematics student <span>building with intelligence.</span></h2>
          <p className="hero-description">
            Undergraduate software engineer with foundations in DSA, OOP, full-stack development,
            machine learning, REST APIs, and database management.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="button button-primary">Explore my work <FiArrowUpRight /></a>
            <a href={socialLinks.resume} target="_blank" rel="noreferrer" className="button button-ghost">Download resume <FiArrowDown /></a>
          </div>
          <div className="hero-meta"><span><FiMapPin /> Gurgaon, Haryana, India</span><span className="meta-divider" /><span>VIPS · 2024—2028</span></div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.12 }}
          className="hero-visual"
        >
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="photo-frame"><img src={profilePhoto} alt="Palak Bansal" /></div>
          <div className="floating-note note-top"><span>01</span><strong>AI / ML</strong><small>curious by design</small></div>
          <div className="floating-note note-bottom"><span>02</span><strong>BUILD</strong><small>learn · ship · iterate</small></div>
        </motion.div>
      </div>
      <a className="scroll-cue" href="#about"><span>Scroll to explore</span><FiArrowDown /></a>
    </section>
  );
};

export default Hero;
