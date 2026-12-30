import { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const MagneticLink = ({ children, ...props }) => {
  const linkRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const moveTowardPointer = (event) => {
    if (reducedMotion || !window.matchMedia('(pointer: fine)').matches) return;
    const bounds = linkRef.current.getBoundingClientRect();
    const offsetX = (event.clientX - bounds.left - bounds.width / 2) * 0.12;
    const offsetY = (event.clientY - bounds.top - bounds.height / 2) * 0.18;
    event.currentTarget.style.setProperty('--magnetic-x', `${Math.max(-12, Math.min(12, offsetX))}px`);
    event.currentTarget.style.setProperty('--magnetic-y', `${Math.max(-10, Math.min(10, offsetY))}px`);
  };

  const reset = (event) => {
    event.currentTarget.style.setProperty('--magnetic-x', '0px');
    event.currentTarget.style.setProperty('--magnetic-y', '0px');
  };

  return (
    <motion.a
      {...props}
      ref={linkRef}
      className={`${props.className || ''} magnetic-link`}
      style={{ '--magnetic-x': '0px', '--magnetic-y': '0px' }}
      onPointerMove={moveTowardPointer}
      onPointerLeave={reset}
      whileHover={reducedMotion ? undefined : { scale: 1.035 }}
      whileTap={reducedMotion ? undefined : { scale: 0.96 }}
    >
      {children}
    </motion.a>
  );
};

export default MagneticLink;
