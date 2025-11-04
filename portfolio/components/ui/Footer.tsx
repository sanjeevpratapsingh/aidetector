'use client';

import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-12 px-4 sm:px-6 lg:px-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <motion.h3
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-bold gradient-text mb-4 cursor-pointer"
            >
              Portfolio
            </motion.h3>
            <p className="text-gray-400">
              Creating beautiful digital experiences with modern web technologies.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((link) => (
                <motion.a
                  key={link}
                  whileHover={{ x: 5 }}
                  href={`#${link.toLowerCase()}`}
                  className="block text-gray-400 hover:text-white transition-colors"
                >
                  {link}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Connect</h4>
            <div className="flex gap-4">
              {[
                { name: 'GitHub', link: '#' },
                { name: 'LinkedIn', link: '#' },
                { name: 'Twitter', link: '#' },
                { name: 'Email', link: '#' },
              ].map((social) => (
                <motion.a
                  key={social.name}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  href={social.link}
                  className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-blue-600/20 transition-colors"
                  aria-label={social.name}
                >
                  <span className="text-sm">{social.name[0]}</span>
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-white/10 text-center">
          <p className="text-gray-400">
            © {currentYear} Portfolio. Built with ❤️ using Next.js, Three.js & Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
