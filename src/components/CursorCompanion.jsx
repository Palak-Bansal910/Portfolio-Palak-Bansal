import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

const CursorCompanion = () => {
  const cursorRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || window.matchMedia('(pointer: coarse)').matches) return undefined;
    const cursor = cursorRef.current;
    if (!cursor) return undefined;

    const move = (event) => {
      cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
    };
    const setTarget = (event) => {
      cursor.classList.remove('cursor-hidden');
      const target = event.target.closest('a, button, [data-cursor]');
      if (!target) {
        cursor.dataset.label = '';
        cursor.classList.remove('cursor-active');
        return;
      }
      cursor.dataset.label = target.dataset.cursor || (target.matches('a') ? 'GO' : 'OPEN');
      cursor.classList.add('cursor-active');
    };
    const hide = () => cursor.classList.add('cursor-hidden');
    const show = () => cursor.classList.remove('cursor-hidden');

    document.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerover', setTarget);
    document.addEventListener('pointerout', setTarget);
    document.addEventListener('pointerleave', hide);
    document.addEventListener('pointerenter', show);
    return () => {
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', setTarget);
      document.removeEventListener('pointerout', setTarget);
      document.removeEventListener('pointerleave', hide);
      document.removeEventListener('pointerenter', show);
    };
  }, [reducedMotion]);

  return <div ref={cursorRef} className="cursor-companion" data-label="" aria-hidden="true" />;
};

export default CursorCompanion;
