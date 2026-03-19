import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Mail, MapPin, Send, Linkedin, Briefcase } from 'lucide-react';
import { toast } from 'sonner';

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast.error('Missing fields', { description: 'Please fill in all fields before sending.' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error('Invalid email', { description: 'Please enter a valid email address.' });
      return;
    }

    // 2. Rate Limiting (60 seconds cooldown)
    const lastSubmit = localStorage.getItem('lastSubmitTime');
    if (lastSubmit) {
      const timeSinceLast = Date.now() - parseInt(lastSubmit, 10);
      if (timeSinceLast < 60000) {
        const waitTime = Math.ceil((60000 - timeSinceLast) / 1000);
        toast.error('Too many requests', { description: `Please wait ${waitTime} seconds before sending another message.` });
        return;
      }
    }

    setIsSubmitting(true);

    try {
      // 3. Send message via EmailJS API
      const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          service_id: "service_c5f6wmi",
          template_id: "template_kn6f3gd",
          user_id: "HNZeCzvDioIp9an_l",
          template_params: {
            name: formData.name,
            email: formData.email,
            message: formData.message,
          }
        })
      });

      if (response.ok) {
        localStorage.setItem('lastSubmitTime', Date.now().toString());
        toast.success('Message sent successfully!', {
          description: "Thank you for reaching out. I'll get back to you soon.",
        });
        setFormData({ name: '', email: '', message: '' });
      } else {
        throw new Error('Failed to send');
      }
    } catch (error) {
      toast.error('Something went wrong', {
        description: 'Failed to send the message. Please try again later.',
      });
    } finally {
      setIsSubmitting(false);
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

  const formVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1] as const,
        delay: 0.3,
      },
    },
  };

  const socialLinks = [
    { icon: Mail, label: 'Email', href: 'mailto:janapriyabotta2509@gmail.com' },
    { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/jana-priya-botta-8bb967227/' },
    { icon: Briefcase, label: 'Naukri', href: '#' },
  ];

  return (
    <section
      id="contact"
      ref={ref}
      className="py-20 md:py-24 px-6 bg-white dark:bg-zinc-900"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        {/* Contact Info */}
        <motion.div
          className="space-y-10 md:space-y-12"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <motion.div variants={itemVariants}>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif mb-4 md:mb-6 leading-tight">
              Let's create something <span className="italic font-light">meaningful</span>.
            </h2>
            <p className="text-zinc-500 max-w-sm text-sm md:text-base">
              I'm currently open to new opportunities and collaborations. Drop me a message!
            </p>
          </motion.div>

          <motion.div className="space-y-5 md:space-y-6" variants={itemVariants}>
            <motion.div
              className="flex items-center gap-4"
              whileHover={{ x: 5 }}
              transition={{ duration: 0.2 }}
            >
              <div className="w-11 h-11 md:w-12 md:h-12 bg-primary/10 flex items-center justify-center rounded-custom text-primary">
                <Mail className="w-4 h-4 md:w-5 md:h-5" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest opacity-50">Email</p>
                <a
                  href="mailto:janapriyabotta@gmail.com"
                  className="text-base md:text-lg font-serif hover:text-primary transition-colors"
                >
                  janapriyabotta@gmail.com
                </a>
              </div>
            </motion.div>

            <motion.div
              className="flex items-center gap-4"
              whileHover={{ x: 5 }}
              transition={{ duration: 0.2 }}
            >
              <div className="w-11 h-11 md:w-12 md:h-12 bg-primary/10 flex items-center justify-center rounded-custom text-primary">
                <MapPin className="w-4 h-4 md:w-5 md:h-5" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest opacity-50">Location</p>
                <p className="text-base md:text-lg font-serif">Hyderabad, India</p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div className="flex gap-4" variants={itemVariants}>
            {socialLinks.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                className="w-10 h-10 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center rounded-custom hover:bg-primary hover:border-primary hover:text-white transition-all duration-300"
                whileHover={{ scale: 1.1, y: -3 }}
                whileTap={{ scale: 0.95 }}
                aria-label={social.label}
              >
                <social.icon className="w-4 h-4" />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          className="bg-brand-dark p-6 md:p-8 lg:p-12 rounded-custom text-white"
          variants={formVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
              <motion.div
                className="space-y-2"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 }}
              >
                <label className="text-[10px] font-bold uppercase tracking-widest opacity-60">
                  Full Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Doe"
                  required
                  className="w-full bg-zinc-800/50 border-none focus:ring-1 focus:ring-primary rounded-custom py-3 px-4 placeholder:text-zinc-600 text-sm transition-all"
                />
              </motion.div>
              <motion.div
                className="space-y-2"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 }}
              >
                <label className="text-[10px] font-bold uppercase tracking-widest opacity-60">
                  Email Address
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="john@example.com"
                  required
                  className="w-full bg-zinc-800/50 border-none focus:ring-1 focus:ring-primary rounded-custom py-3 px-4 placeholder:text-zinc-600 text-sm transition-all"
                />
              </motion.div>
            </div>

            <motion.div
              className="space-y-2"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 }}
            >
              <label className="text-[10px] font-bold uppercase tracking-widest opacity-60">
                Message
              </label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Tell me about your project..."
                rows={5}
                required
                className="w-full bg-zinc-800/50 border-none focus:ring-1 focus:ring-primary rounded-custom py-3 px-4 placeholder:text-zinc-600 resize-none text-sm transition-all"
              />
            </motion.div>

            <motion.button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 md:py-4 bg-primary text-brand-dark font-bold rounded-custom hover:bg-white transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {isSubmitting ? (
                <>
                  <motion.div
                    className="w-5 h-5 border-2 border-brand-dark/30 border-t-brand-dark rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Send Message
                </>
              )}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
