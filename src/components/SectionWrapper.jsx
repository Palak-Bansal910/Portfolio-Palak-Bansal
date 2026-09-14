import { motion } from 'framer-motion';

const SectionWrapper = ({ id, title, children }) => {
  return (
    <section id={id} className="section-shell">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
        className="content-width"
      >
        <div className="section-kicker">
          <span>{String(['about', 'skills', 'projects', 'experience', 'achievements', 'contact'].indexOf(id) + 1).padStart(2, '0')}</span>
          <span className="kicker-line" />
          {title}
        </div>
        {children}
      </motion.div>
    </section>
  );
};

export default SectionWrapper;
