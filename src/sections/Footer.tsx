import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#work', label: 'Work' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <footer className="py-10 md:py-12 px-6 border-t border-zinc-200 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
        {/* Logo */}
        <motion.div
          className="text-xl md:text-2xl font-serif font-bold tracking-tighter"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          JPB
        </motion.div>

        {/* Navigation Links */}
        <motion.div
          className="flex gap-6 md:gap-8 text-[10px] font-bold uppercase tracking-[0.2em] opacity-60"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {navLinks.map((link) => (
            <motion.a
              key={link.href}
              href={link.href}
              className="hover:text-primary transition-colors duration-300"
              whileHover={{ y: -2 }}
            >
              {link.label}
            </motion.a>
          ))}
        </motion.div>

        {/* Copyright */}
        <motion.p
          className="text-[10px] font-bold uppercase tracking-widest opacity-40 flex items-center gap-1"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          © {currentYear} Jana Priya Botta. Built with
          <Heart className="w-3 h-3 text-primary fill-primary" />
        </motion.p>
      </div>
    </footer>
  );
}
