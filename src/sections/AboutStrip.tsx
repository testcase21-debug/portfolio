import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function AboutStrip() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const items = [
    {
      title: 'Tech Stack',
      content: 'Figma, Adobe Creative Suite, Miro, ProtoPie, Webflow, Basic HTML/CSS/JS.',
    },
    {
      title: 'Core Focus',
      content: 'User Research, Interaction Design, Visual Identity, Information Architecture.',
    },
    {
      title: 'Current Role',
      content: 'Associate UX Designer at Tech Mahindra, delivering enterprise-scale solutions.',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section
      id="about"
      ref={ref}
      className="bg-brand-dark py-14 md:py-16 text-zinc-100"
    >
      <motion.div
        className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        {items.map((item) => (
          <motion.div
            key={item.title}
            className="space-y-3"
            variants={itemVariants}
          >
            <h4 className="text-primary text-xs font-bold tracking-[0.2em] uppercase">
              {item.title}
            </h4>
            <p className="text-zinc-400 text-sm leading-relaxed">
              {item.content}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
