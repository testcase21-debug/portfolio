import { motion } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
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

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.95, x: 50 },
    visible: {
      opacity: 1,
      scale: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1] as const,
        delay: 0.4,
      },
    },
  };

  const statsVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1] as const,
        delay: 0.8,
      },
    },
  };

  const stats = [
    { value: '2.5+', label: 'Years Exp' },
    { value: '4', label: 'Projects' },
    { value: '2', label: 'Certifications' },
  ];

  return (
    <section id="hero" className="pt-32 md:pt-40 pb-20 px-6 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Text Content */}
        <motion.div
          className="space-y-6 md:space-y-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.span
            variants={itemVariants}
            className="inline-block px-4 py-1.5 bg-primary/10 text-primary font-bold text-xs tracking-widest uppercase rounded-full"
          >
            UI / UX Designer
          </motion.span>

          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif leading-[0.95] tracking-tight"
          >
            Jana Priya
            <br />
            Botta
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-base md:text-lg text-zinc-600 dark:text-zinc-400 max-w-md leading-relaxed"
          >
            Crafting human-centric digital experiences with a focus on empathy, aesthetics, and measurable impact. Currently designing at Tech Mahindra.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-4 pt-2"
          >
            <motion.a
              href="#work"
              className="group px-6 md:px-8 py-3.5 md:py-4 bg-brand-dark dark:bg-zinc-100 dark:text-brand-dark text-white font-bold rounded-custom hover:bg-primary transition-all duration-300 flex items-center gap-2"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              View Work
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.a>
            <motion.a
              href="#contact"
              className="group px-6 md:px-8 py-3.5 md:py-4 border border-zinc-300 dark:border-zinc-700 font-bold rounded-custom hover:border-primary hover:text-primary transition-all duration-300 flex items-center gap-2"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              <Mail className="w-4 h-4" />
              Get In Touch
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Hero Image and Stats */}
        <motion.div
          className="relative mt-8 lg:mt-0 w-[85%] sm:w-[70%] lg:w-[80%] max-w-md mx-auto"
          variants={imageVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Decorative Frame */}
          <motion.div
            className="absolute -top-4 md:-top-6 -right-4 md:-right-6 w-full h-full border-2 border-primary rounded-custom -z-10"
            initial={{ opacity: 0, x: 20, y: -20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          />

          {/* Main Image */}
          <div className="aspect-[4/5] rounded-custom overflow-hidden border-4 md:border-8 border-white dark:border-zinc-800 shadow-2xl relative z-10 w-full">
            <img
              src="/profile.jpeg"
              alt="Jana Priya Botta"
              className="w-full h-full object-cover object-[center_25%] sepia-filter"
            />
          </div>

          {/* Stats Bar */}
          <motion.div
            className="absolute -bottom-6 md:-bottom-8 -left-[5%] w-[110%] bg-white dark:bg-zinc-800 shadow-xl p-2 sm:p-4 md:p-6 rounded-custom grid grid-cols-3 text-center z-20"
            variants={statsVariants}
            initial="hidden"
            animate="visible"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className={`${index === 1 ? 'border-x border-zinc-100 dark:border-zinc-700' : ''} px-1`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + index * 0.1, duration: 0.4 }}
              >
                <p className="text-lg sm:text-xl md:text-2xl font-serif font-bold text-primary">{stat.value}</p>
                <p className="text-[8px] sm:text-[9px] md:text-[10px] uppercase tracking-wide sm:tracking-widest font-bold opacity-60 break-words leading-tight mt-0.5">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
