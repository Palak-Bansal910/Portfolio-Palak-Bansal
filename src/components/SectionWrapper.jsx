import { motion } from 'framer-motion';

const SectionWrapper = ({ id, title, children }) => {
  return (
    <section id={id} className="py-20 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
        className="mx-auto max-w-6xl px-6 sm:px-8"
      >
        <div className="mb-12 flex items-center gap-3 text-sm uppercase tracking-[0.24em] text-cyan-300">
          <span className="inline-block h-0.5 w-14 bg-cyan-300" />
          {title}
        </div>
        {children}
      </motion.div>
    </section>
  );
};

export default SectionWrapper;
