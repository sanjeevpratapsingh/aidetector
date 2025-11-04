'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  const stats = [
    { label: 'Years Experience', value: '5+' },
    { label: 'Projects Completed', value: '50+' },
    { label: 'Technologies', value: '20+' },
    { label: 'Happy Clients', value: '30+' },
  ];

  return (
    <section id="about" className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Section Title */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
              About <span className="gradient-text">Me</span>
            </h2>
            <div className="w-20 h-1 bg-blue-500 mx-auto"></div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <motion.div variants={itemVariants} className="space-y-6">
              <h3 className="text-3xl font-bold text-white">
                Hi, I&apos;m a <span className="gradient-text">Full-Stack Developer</span>
              </h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                I&apos;m a passionate developer who loves creating beautiful, functional, and
                user-friendly web applications. With expertise in modern web technologies,
                I bring ideas to life through clean code and intuitive design.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                My journey in web development started with a curiosity for how things work
                on the internet. Since then, I&apos;ve been constantly learning and evolving,
                staying up-to-date with the latest technologies and best practices.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                I specialize in building modern web applications using React, Next.js, and
                Three.js, creating experiences that are not just functional but also visually
                stunning and performant.
              </p>
            </motion.div>

            {/* Stats Grid */}
            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="glass p-6 rounded-2xl text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={inView ? { scale: 1 } : { scale: 0 }}
                    transition={{ delay: index * 0.1 + 0.5, type: 'spring', stiffness: 100 }}
                    className="text-4xl font-bold gradient-text mb-2"
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-gray-400 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Additional Info Cards */}
          <motion.div
            variants={containerVariants}
            className="grid md:grid-cols-3 gap-8 mt-16"
          >
            {[
              {
                title: 'Design',
                description: 'Creating beautiful, intuitive interfaces with attention to detail and user experience.',
                icon: '🎨',
              },
              {
                title: 'Development',
                description: 'Building robust, scalable applications with clean, maintainable code.',
                icon: '💻',
              },
              {
                title: 'Innovation',
                description: 'Exploring new technologies and pushing boundaries to create unique experiences.',
                icon: '🚀',
              },
            ].map((card, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="glass p-8 rounded-2xl"
              >
                <div className="text-5xl mb-4">{card.icon}</div>
                <h4 className="text-2xl font-bold text-white mb-3">{card.title}</h4>
                <p className="text-gray-400">{card.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
