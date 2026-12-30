import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import BlockyAvatar from './BlockyAvatar.jsx';

const HeroWorld = () => {
  const [waving, setWaving] = useState(false);
  const waveTimer = useRef(null);
  const reducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 900], [0, 54]);

  useEffect(() => () => window.clearTimeout(waveTimer.current), []);

  const waveHello = () => {
    setWaving(true);
    window.clearTimeout(waveTimer.current);
    waveTimer.current = window.setTimeout(() => setWaving(false), 900);
  };

  return (
    <motion.div className="hero-world" style={{ y: reducedMotion ? 0 : parallaxY }} role="group" aria-label="Illustrated creative developer world">
      <div className="world-skyline" aria-hidden="true">
        <span className="world-ring ring-one" />
        <span className="world-ring ring-two" />
        <span className="world-spark spark-one">✦</span>
        <span className="world-spark spark-two">✳</span>
        <span className="world-spark spark-three">✦</span>
        <span className="world-cube world-cube-one" />
        <span className="world-cube world-cube-two" />
        <span className="world-cube world-cube-three" />
        <span className="world-floating-word">CREATE<br /> / PLAY / BUILD</span>
      </div>

      <motion.div
        className="world-code-card"
        aria-hidden="true"
        animate={reducedMotion ? undefined : { y: [0, -11, 0], rotate: [-4, -2, -4] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="world-card-tab"><i /><i /><i /> palak.py</span>
        <span className="code-line"><b>01</b> <em>ideas</em> = <strong>"curiosity"</strong></span>
        <span className="code-line"><b>02</b> <em>while</em> True:</span>
        <span className="code-line code-line-indent"><b>03</b> build(ideas)</span>
      </motion.div>

      <motion.div
        className="world-stack-tag"
        aria-hidden="true"
        animate={reducedMotion ? undefined : { y: [0, 9, 0], rotate: [5, 2, 5] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span>POWERED BY</span><strong>Curiosity + Code</strong>
      </motion.div>

      <div className="world-platform platform-back" aria-hidden="true" />
      <div className="world-platform platform-front" aria-hidden="true" />

      <button
        type="button"
        className={`hero-mascot${waving ? ' is-waving' : ''}`}
        onClick={waveHello}
        onPointerEnter={waveHello}
        onPointerLeave={() => setWaving(false)}
        aria-label="Meet Palak's avatar. Activate to wave hello."
        data-cursor="WAVE"
      >
        <span className="avatar-speech">HEY, BUILDER!</span>
        <BlockyAvatar decorative />
      </button>

      <div className="world-laptop" aria-hidden="true">
        <div className="laptop-screen">
          <span className="laptop-mark">&lt;/&gt;</span>
          <span className="laptop-code-line line-a" />
          <span className="laptop-code-line line-b" />
          <span className="laptop-code-line line-c" />
          <span className="laptop-code-line line-d" />
        </div>
        <div className="laptop-base" />
      </div>

      <span className="world-tech-chip chip-react" aria-hidden="true">REACT</span>
      <span className="world-tech-chip chip-python" aria-hidden="true">PYTHON</span>
      <span className="world-tech-chip chip-node" aria-hidden="true">NODE.JS</span>
      <span className="world-world-label">WORLD 01 <b>·</b> IDEAS IN MOTION</span>
    </motion.div>
  );
};

export default HeroWorld;
