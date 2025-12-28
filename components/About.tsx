import React from "react";
import CountUp from 'react-countup';
import { useEffect, useState, useRef } from 'react';
import { motion } from "framer-motion";
import AOS from "aos";
import "aos/dist/aos.css";

const About: React.FC = () => {
  const stats = [
    { number: 150, label: 'Projects Completed', suffix: '+' },
    { number: 10000000, label: 'Organic Impressions', suffix: '+' },
    { number: 500, label: 'Avg Client ROI', suffix: '%' },
    { number: 12, label: 'Industry Awards', suffix: '+' },
  ];

  const [animateStats, setAnimateStats] = useState(false);
  const statsRef = useRef<HTMLDivElement | null>(null);

  // Initialize AOS
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100,
      delay: 200,
    });
  }, []);

  // Intersection Observer for Framer Motion animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setAnimateStats(true);
        }
      },
      { threshold: 0.3 }
    );

    if (statsRef.current) observer.observe(statsRef.current);

    return () => observer.disconnect();
  }, []);

  const expertise = [
    {
      number: "01",
      title: "Strategic Planning",
      description: "Data-driven strategies that align with your business goals and market positioning."
    },
    {
      number: "02",
      title: "Content Excellence",
      description: "Compelling narratives that convert audiences into loyal customers and advocates."
    },
    {
      number: "03",
      title: "Growth Execution",
      description: "Rapid deployment of scalable systems that deliver measurable results consistently."
    },
    {
      number: "04",
      title: "Performance Optimization",
      description: "Continuous testing and refinement to maximize ROI and campaign effectiveness."
    }
  ];

  // Framer Motion variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const imageVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    },
    hover: {
      scale: 1.05,
      rotate: [0, -1, 1, -1, 0],
      transition: {
        duration: 0.6
      }
    }
  };

  const statCardVariants = {
    hidden: { scale: 0.9, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "backOut"
      }
    },
    hover: {
      scale: 1.05,
      y: -10,
      boxShadow: "0 20px 40px rgba(147, 51, 234, 0.3)",
      transition: {
        duration: 0.3
      }
    }
  };

  const expertiseCardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    },
    hover: {
      y: -15,
      borderColor: "rgba(147, 51, 234, 0.5)",
      boxShadow: "0 25px 50px rgba(147, 51, 234, 0.25)",
      transition: {
        duration: 0.4
      }
    }
  };

  return (
    <motion.section
      id="about"
      className="relative py-20 md:py-32 overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      {/* Animated Background Effects */}
      <motion.div 
        className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[150px] pointer-events-none"
        animate={{
          x: [0, 30, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
      />
      <motion.div 
        className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[150px] pointer-events-none"
        animate={{
          x: [0, -20, 0],
          y: [0, 20, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left: Image Section */}
          <motion.div 
            className="order-2 lg:order-1"
            variants={itemVariants}
            data-aos="fade-right"
            data-aos-delay="200"
          >
            <div className="relative max-w-xl mx-auto lg:mx-0">
              {/* Decorative Frames with AOS */}
              <div 
                className="absolute -top-6 -left-6 w-full h-full border-2 border-purple-500/20 rounded-3xl pointer-events-none"
                data-aos="zoom-in"
                data-aos-delay="400"
              />
              <div 
                className="absolute -bottom-6 -right-6 w-full h-full border border-white/5 rounded-3xl pointer-events-none"
                data-aos="zoom-in"
                data-aos-delay="600"
              />

              {/* Main Image Container */}
              <motion.div 
                className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-zinc-900/80 to-zinc-900/40 backdrop-blur-xl border border-white/10 p-3 shadow-2xl"
                variants={imageVariants}
                whileHover="hover"
              >
                <motion.img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800&h=1000"
                  alt="Alex Sezun - Marketing Expert"
                  className="rounded-2xl w-full object-cover aspect-[4/5] grayscale hover:grayscale-0 transition-all duration-1000 scale-105 hover:scale-100"
                  whileInView={{ scale: 1.05 }}
                  transition={{ duration: 1 }}
                />
                
                {/* Overlay with animation */}
                <motion.div 
                  className="absolute inset-3 rounded-2xl bg-gradient-to-t from-purple-600/20 via-purple-600/10 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                  whileHover={{ opacity: 1 }}
                />
              </motion.div>

              {/* Floating Badge with combined animations */}
              <motion.div 
                className="absolute top-8 -right-6 bg-gradient-to-br from-zinc-900/95 to-zinc-900/80 backdrop-blur-xl border border-purple-500/20 px-6 py-4 rounded-2xl shadow-2xl hidden md:block"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 }}
                whileHover={{ 
                  scale: 1.1,
                  borderColor: "rgba(147, 51, 234, 0.5)",
                  boxShadow: "0 0 30px rgba(147, 51, 234, 0.3)"
                }}
                data-aos="fade-left"
                data-aos-delay="800"
              >
                <div className="flex items-center gap-3">
                  <motion.div 
                    className="w-3 h-3 bg-green-500 rounded-full"
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-zinc-400">Status</div>
                    <div className="text-sm font-bold text-white">Available</div>
                  </div>
                </div>
              </motion.div>

              {/* Bottom Badge with combined animations */}
              <motion.div 
                className="absolute -bottom-8 left-8 bg-gradient-to-br from-zinc-900/95 to-zinc-900/80 backdrop-blur-xl border border-white/10 px-6 py-4 rounded-2xl shadow-2xl hidden sm:block"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                whileHover={{ scale: 1.05 }}
                data-aos="fade-up"
                data-aos-delay="1000"
              >
                <div className="text-3xl font-black text-white mb-1">125%</div>
                <div className="text-xs font-bold uppercase tracking-wider text-zinc-400">Avg ROI Increase</div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Content Section */}
          <motion.div 
            className="order-1 lg:order-2"
            variants={itemVariants}
            data-aos="fade-left"
          >
            {/* Badge with animation */}
            <motion.div 
              className="inline-flex items-center gap-2 px-4 py-2 bg-purple-600/10 border border-purple-500/20 rounded-full mb-6"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              whileHover={{ scale: 1.05 }}
            >
              <span className="text-sm font-bold uppercase tracking-wider text-purple-400">
                About Me
              </span>
            </motion.div>

            {/* Heading with gradient animation */}
            <motion.h2 
              className="text-4xl sm:text-5xl lg:text-6xl font-black mb-8 leading-[1.1]"
              variants={itemVariants}
              data-aos="fade-up"
            >
              Strategy that{" "}
              <motion.span 
                className="bg-gradient-to-r from-purple-400 via-pink-500 to-purple-600 bg-clip-text text-transparent"
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{
                  backgroundSize: "200% 200%",
                }}
              >
                Outperforms
              </motion.span>
            </motion.h2>

            {/* Description with staggered text */}
            <motion.div 
              className="space-y-6 text-lg text-zinc-400 leading-relaxed mb-10"
              variants={containerVariants}
            >
              <motion.p variants={itemVariants}>
                I'm <span className="text-white font-semibold">Alex Sezun</span>, a marketing strategist who transforms ambitious brands into industry leaders. In a world of fleeting attention, I build sustainable growth engines that generate lasting authority.
              </motion.p>
              <motion.p variants={itemVariants}>
                With over 8 years in growth marketing, I've mastered the intersection of{" "}
                <span className="text-purple-400 font-semibold">compelling storytelling</span> and{" "}
                <span className="text-purple-400 font-semibold">data-driven optimization</span>. The result? Campaigns that don't just perform—they dominate.
              </motion.p>
            </motion.div>

            {/* Stats Grid */}
            <div ref={statsRef} className="grid grid-cols-2 gap-8 mb-12">
              {stats.map((stat, idx) => (
                <motion.div 
                  key={idx} 
                  className="text-center lg:text-left"
                  variants={statCardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  whileHover="hover"
                  data-aos="zoom-in"
                  data-aos-delay={idx * 100}
                >
                  <div className="text-3xl sm:text-4xl font-black mb-2">
                    {animateStats ? (
                      <CountUp 
                        end={stat.number} 
                        duration={2.5} 
                        separator="," 
                        delay={0.2}
                      />
                    ) : (
                      0
                    )}
                    {stat.suffix}
                  </div>
                  <div className="text-xs sm:text-sm text-zinc-500 font-bold uppercase tracking-wider">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA Button with combined animations */}
            <motion.a
              href="#contact"
              className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold rounded-2xl transition-all duration-300 shadow-lg shadow-purple-600/30 hover:shadow-xl hover:shadow-purple-600/50 relative overflow-hidden"
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 0 40px rgba(147, 51, 234, 0.5)"
              }}
              whileTap={{ scale: 0.95 }}
              data-aos="zoom-in"
              data-aos-delay="400"
            >
              <motion.span
                className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.6 }}
              />
              <span className="relative z-10">Let's Work Together</span>
              <motion.svg
                className="w-5 h-5 relative z-10"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </motion.svg>
            </motion.a>
          </motion.div>
        </div>

        {/* Expertise Section */}
        <motion.div 
          className="mt-28 sm:mt-40"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          data-aos="fade-up"
        >
          <div className="text-center mb-16">
            <motion.span 
              className="inline-block px-4 py-2 bg-purple-600/10 border border-purple-500/20 rounded-full text-sm font-bold uppercase tracking-wider text-purple-400 mb-6"
              whileHover={{ scale: 1.05 }}
            >
              My Approach
            </motion.span>
            <motion.h3 
              className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-8"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              How I Drive <span className="text-purple-400">Results</span>
            </motion.h3>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {expertise.map((item, idx) => (
              <motion.div
                key={idx}
                className="group relative bg-gradient-to-br from-zinc-900/80 to-zinc-900/40 backdrop-blur-xl border border-white/5 rounded-2xl p-8 hover:border-purple-500/30 transition-all duration-500"
                variants={expertiseCardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                whileHover="hover"
                data-aos="fade-up"
                data-aos-delay={idx * 200}
              >
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-br from-purple-600/0 to-pink-600/0 group-hover:from-purple-600/5 group-hover:to-pink-600/5 rounded-2xl transition-all duration-500"
                  whileHover={{ opacity: 1 }}
                />
                
                <div className="relative">
                  <motion.div 
                    className="text-6xl font-black text-purple-500/20 mb-4 group-hover:text-purple-500/30 transition-colors"
                    whileHover={{ scale: 1.1 }}
                  >
                    {item.number}
                  </motion.div>
                  
                  <h4 className="text-xl font-bold text-white mb-4 group-hover:text-purple-400 transition-colors">
                    {item.title}
                  </h4>
                  
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Animated Arrow */}
                <motion.div 
                  className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100"
                  initial={{ x: 20 }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <svg className="w-6 h-6 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default About;