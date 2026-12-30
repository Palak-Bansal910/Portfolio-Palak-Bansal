import { motion, useReducedMotion } from 'framer-motion';
import BlockyAvatar from './BlockyAvatar.jsx';

const sectionNumbers = {
  about: '01',
  skills: '02',
  projects: '03',
  experience: '04',
  achievements: '05',
  contact: '06',
};

const SectionWrapper = ({ id, title, children }) => {
  const reducedMotion = useReducedMotion();
  const showAvatar = ['about', 'achievements'].includes(id);
  return (
    <section id={id} className={`section-shell section-shell-${id}`}>
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 48, scale: 0.985 }}
        whileInView={reducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: false, amount: 0.05 }}
        transition={{ duration: 0.65, ease: [0.2, 0.8, 0.2, 1] }}
        className="content-width"
      >
        {showAvatar && <BlockyAvatar className={`section-avatar section-avatar-${id}`} decorative />}
        <div className="section-kicker">
          <span>{sectionNumbers[id]}</span>
          <span className="kicker-line" />
          {title}
        </div>
        {children}
      </motion.div>
    </section>
  );
};

export default SectionWrapper;
