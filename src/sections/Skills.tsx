import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Pencil, ShieldCheck, Zap } from 'lucide-react';

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const skills = [
    {
      icon: Pencil,
      title: 'UI Design',
      description: 'Creating visually stunning and pixel-perfect interfaces that reflect brand values and ensure readability.',
      tags: ['Design Systems', 'Typography'],
    },
    {
      icon: ShieldCheck,
      title: 'UX Research',
      description: 'Utilizing quantitative and qualitative data to identify user pain points and validate design assumptions.',
      tags: ['Interviews', 'Usability Testing'],
    },
    {
      icon: Zap,
      title: 'Prototyping',
      description: 'Bringing static designs to life with interactive flows and micro-animations to test the user experience.',
      tags: ['Hi-Fi Proto', 'Micro-interactions'],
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

  const headerVariants = {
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

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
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
      ref={ref}
      className="py-20 md:py-24 px-6 bg-zinc-50 dark:bg-zinc-950"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="mb-12 md:mb-16"
          variants={headerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif mb-4">
            What I Bring
          </h2>
          <motion.div
            className="w-16 md:w-20 h-1 bg-primary"
            initial={{ scaleX: 0, originX: 0 }}
            animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] as const }}
          />
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {skills.map((skill) => (
            <motion.div
              key={skill.title}
              className="group p-6 md:p-8 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-custom hover:shadow-xl transition-all duration-500"
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              <motion.div
                className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300"
                whileHover={{ rotate: 5, scale: 1.05 }}
              >
                <skill.icon className="w-6 h-6" strokeWidth={1.5} />
              </motion.div>

              <h3 className="text-xl font-serif font-bold mb-4">{skill.title}</h3>

              <p className="text-zinc-500 text-sm mb-6 leading-relaxed">
                {skill.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {skill.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 bg-zinc-100 dark:bg-zinc-800 text-[10px] font-bold uppercase tracking-wider rounded-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
