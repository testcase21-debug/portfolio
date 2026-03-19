import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import { Lock, ArrowUpRight } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';

interface Project {
  id: string;
  number: string;
  category: string;
  title: string;
  description: string;
  image?: string;
  iframeUrl?: string;
  isLocked?: boolean;
  details?: {
    role: string;
    timeline: string;
    platform: string;
    tools: string;
    challenge: string;
    solution: string;
    fullImage?: string;
  };
}

export default function Works() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [passwordInput, setPasswordInput] = useState('');
  const [isPasswordError, setIsPasswordError] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);

  const projects: Project[] = [
    {
      id: 'project1',
      number: '01',
      category: 'E-commerce',
      title: 'Flipkart Redesign',
      description: 'A modern, intuitive redesign for better shopping experiences.',
      iframeUrl: 'https://embed.figma.com/design/5NYEvvax0hGbu6bPLKr7YE/Untitled?node-id=0-1&embed-host=share',
      details: {
        role: 'UI/UX Designer',
        timeline: '3 Months',
        platform: 'Web & Mobile',
        tools: 'Figma',
        challenge: 'Redesigning a massive e-commerce platform to improve user navigation and checkout speed.',
        solution: 'Streamlined the user journey, simplified the interface, and implemented a cleaner visual hierarchy.',
      },
    },
    {
      id: 'project2',
      number: '02',
      category: 'Fintech',
      title: 'Groww App Redesign',
      description: 'Refined investment platform for modern users.',
      iframeUrl: 'https://embed.figma.com/design/1Vf4KEDy9cZJMCtCvrOWFI/Untitled?node-id=0-1&embed-host=share',
      details: {
        role: 'Product Designer',
        timeline: '4 Months',
        platform: 'Mobile App',
        tools: 'Figma',
        challenge: 'Making complex financial data easy to understand for new investors.',
        solution: 'Introduced clearer data visualization and a simplified portfolio tracking experience.',
      },
    },
    {
      id: 'project3',
      number: '03',
      category: 'Service',
      title: 'Food Catering Website',
      description: 'Delicious online presence for a catering business.',
      iframeUrl: 'https://embed.figma.com/design/uqNlDHnJeQBUZNP3PUhwtw/Untitled?node-id=0-1&embed-host=share',
      details: {
        role: 'UI Designer',
        timeline: '2 Months',
        platform: 'Web',
        tools: 'Figma',
        challenge: 'Creating an appetizing and easy-to-use ordering system for large events.',
        solution: 'A visually rich website focused on high-quality meal imagery and a seamless booking flow.',
      },
    },
  ];

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    setIsUnlocked(!project.isLocked);
    setPasswordInput('');
    setIsPasswordError(false);
  };

  const handlePasswordSubmit = () => {
    if (passwordInput === 'design2024') {
      setIsUnlocked(true);
      setIsPasswordError(false);
    } else {
      setIsPasswordError(true);
    }
  };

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
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section
      id="work"
      ref={ref}
      className="py-20 md:py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="flex flex-col md:flex-row md:justify-between md:items-end mb-12 md:mb-16 gap-4"
          variants={headerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif mb-3 md:mb-4">
              Selected Works
            </h2>
            <p className="text-zinc-500 text-sm md:text-base">
              A collection of projects solving complex problems.
            </p>
          </div>
          <div className="hidden md:block">
            <p className="text-xs font-bold tracking-[0.3em] text-zinc-300 dark:text-zinc-700 uppercase rotate-90 origin-right translate-y-8">
              SCROLL FOR MORE
            </p>
          </div>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              className="group cursor-pointer relative"
              variants={cardVariants}
              onClick={() => handleProjectClick(project)}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              {/* Large Background Number */}
              <span className="absolute -top-6 md:-top-10 right-0 text-7xl md:text-9xl font-serif text-zinc-100 dark:text-zinc-800/30 -z-10 select-none font-bold">
                {project.number}
              </span>

              {/* Image Container */}
              <div className="overflow-hidden rounded-custom aspect-video bg-zinc-100 dark:bg-zinc-800 mb-5 md:mb-6 relative pointer-events-none group-hover:shadow-lg transition-all duration-500">
                {project.iframeUrl ? (
                  <iframe 
                    src={project.iframeUrl} 
                    className="w-full h-full border-0 disabled" 
                    title={project.title}
                    loading="lazy"
                  />
                ) : (
                  <motion.img
                    src={project.image}
                    alt={project.title}
                    className={`w-full h-full object-cover transition-transform duration-700 ${
                      project.isLocked ? 'grayscale' : ''
                    }`}
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.7 }}
                  />
                )}

                {/* Locked Overlay */}
                {project.isLocked && (
                  <div className="absolute inset-0 bg-brand-dark/50 backdrop-blur-sm flex flex-col items-center justify-center text-white">
                    <Lock className="w-6 h-6 md:w-8 md:h-8 mb-2" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Confidential</span>
                  </div>
                )}

                {/* Hover Overlay */}
                {!project.isLocked && (
                  <motion.div
                    className="absolute inset-0 bg-primary/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <motion.div
                      className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg"
                      initial={{ scale: 0.8 }}
                      whileHover={{ scale: 1.1 }}
                    >
                      <ArrowUpRight className="w-5 h-5 text-brand-dark" />
                    </motion.div>
                  </motion.div>
                )}
              </div>

              {/* Project Info */}
              <div className="flex items-center gap-4 mb-2 md:mb-3">
                <span className="text-primary text-[10px] font-bold uppercase tracking-widest">
                  {project.category}
                </span>
                <div className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
              </div>

              <h3 className="text-xl md:text-2xl font-serif font-bold group-hover:text-primary transition-colors duration-300">
                {project.title}
              </h3>
              <p className="text-zinc-500 text-sm mt-1 md:mt-2">{project.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Project Modal */}
      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto p-0 bg-white dark:bg-zinc-900 border-0">
          <DialogTitle className="sr-only">
            {selectedProject?.title || 'Project Details'}
          </DialogTitle>
          <AnimatePresence mode="wait">
            {selectedProject && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {/* Password Gate */}
                {selectedProject.isLocked && !isUnlocked ? (
                  <motion.div
                    className="py-16 md:py-32 px-6 md:px-12 text-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className="max-w-md mx-auto space-y-6 md:space-y-8">
                      <motion.div
                        className="w-14 h-14 md:w-16 md:h-16 bg-primary/10 text-primary flex items-center justify-center rounded-full mx-auto"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: 'spring' }}
                      >
                        <Lock className="w-6 h-6 md:w-8 md:h-8" />
                      </motion.div>
                      <h2 className="text-2xl md:text-3xl font-serif">This project is protected</h2>
                      <p className="text-zinc-500 text-sm md:text-base">
                        Please enter the password provided to view this case study. If you don't have one, please contact me.
                      </p>
                      <div className="flex flex-col sm:flex-row gap-3">
                        <input
                          type="password"
                          value={passwordInput}
                          onChange={(e) => {
                            setPasswordInput(e.target.value);
                            setIsPasswordError(false);
                          }}
                          placeholder="Password"
                          className="flex-1 bg-zinc-100 dark:bg-zinc-800 border-none rounded-custom px-4 py-3 text-sm"
                          onKeyDown={(e) => e.key === 'Enter' && handlePasswordSubmit()}
                        />
                        <button
                          onClick={handlePasswordSubmit}
                          className="px-6 py-3 bg-primary text-brand-dark font-bold rounded-custom hover:bg-primary/90 transition-colors"
                        >
                          Enter
                        </button>
                      </div>
                      {isPasswordError && (
                        <motion.p
                          className="text-red-500 text-sm"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                        >
                          Incorrect password. Please try again.
                        </motion.p>
                      )}
                    </div>
                  </motion.div>
                ) : (
                  /* Full Case Study Content */
                  <motion.div
                    className="py-10 md:py-16 px-6 md:px-16 space-y-10 md:space-y-12"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4 }}
                  >
                    <header className="space-y-4 md:space-y-6">
                      <span className="text-primary font-bold uppercase text-[10px] tracking-widest">
                        Case Study
                      </span>
                      <h2 className="text-3xl md:text-5xl font-serif">{selectedProject.title}</h2>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 py-6 md:py-8 border-y border-zinc-100 dark:border-zinc-800">
                        <div>
                          <p className="text-[10px] font-bold uppercase opacity-40 mb-1">Role</p>
                          <p className="text-sm font-bold">{selectedProject.details?.role}</p>
                        </div>
                        <div>
                          <p className="text-[10px] font-bold uppercase opacity-40 mb-1">Timeline</p>
                          <p className="text-sm font-bold">{selectedProject.details?.timeline}</p>
                        </div>
                        <div>
                          <p className="text-[10px] font-bold uppercase opacity-40 mb-1">Platform</p>
                          <p className="text-sm font-bold">{selectedProject.details?.platform}</p>
                        </div>
                        <div>
                          <p className="text-[10px] font-bold uppercase opacity-40 mb-1">Tools</p>
                          <p className="text-sm font-bold">{selectedProject.details?.tools}</p>
                        </div>
                      </div>
                    </header>

                    <section className="space-y-6 md:space-y-8">
                      {selectedProject.iframeUrl ? (
                        <div className="w-full h-[500px] md:h-[700px] rounded-custom shadow-xl overflow-hidden border border-zinc-200 dark:border-zinc-800">
                          <iframe 
                            src={selectedProject.iframeUrl} 
                            className="w-full h-full border-0" 
                            allowFullScreen
                            title={selectedProject.title}
                          />
                        </div>
                      ) : (
                        <motion.img
                          src={selectedProject.details?.fullImage}
                          alt={selectedProject.title}
                          className="w-full rounded-custom shadow-xl"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.2 }}
                        />
                      )}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                        <motion.div
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.3 }}
                        >
                          <h3 className="text-xl md:text-2xl font-serif font-bold mb-3 md:mb-4">The Challenge</h3>
                          <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm md:text-base">
                            {selectedProject.details?.challenge}
                          </p>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.4 }}
                        >
                          <h3 className="text-xl md:text-2xl font-serif font-bold mb-3 md:mb-4">The Solution</h3>
                          <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm md:text-base">
                            {selectedProject.details?.solution}
                          </p>
                        </motion.div>
                      </div>
                    </section>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </DialogContent>
      </Dialog>
    </section>
  );
}
