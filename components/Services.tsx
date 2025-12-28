import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Service {
  id: string;
  title: string;
  description: string;
  outcome: string;
  features: string[];
  icon: React.ReactNode;
}

const Services: React.FC = () => {
  const [activeService, setActiveService] = useState<string | null>(null);
  const [isHoverEnabled, setIsHoverEnabled] = useState(true);
  const [hasAnimated, setHasAnimated] = useState(false);

  // Disable hover effects on mobile
  useEffect(() => {
    const checkIsMobile = () => {
      setIsHoverEnabled(window.innerWidth > 768);
    };

    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);
    
    // Trigger animation after mount
    const timer = setTimeout(() => {
      setHasAnimated(true);
    }, 100);
    
    return () => {
      window.removeEventListener('resize', checkIsMobile);
      clearTimeout(timer);
    };
  }, []);

  const services: Service[] = [
    {
      id: '1',
      title: 'Content Strategy',
      description: 'Expertly crafted long-form content, whitepapers, and thought leadership that establishes your brand as an industry authority.',
      outcome: '50%+ increase in organic traffic',
      features: ['SEO-optimized articles', 'Thought leadership', 'Case studies', 'Whitepapers'],
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      )
    },
    {
      id: '2',
      title: 'Growth Marketing',
      description: 'Full-funnel marketing blueprints designed to scale your brand efficiently across all digital platforms and channels.',
      outcome: 'Optimized CAC & sustainable scaling',
      features: ['Funnel optimization', 'A/B testing', 'Analytics setup', 'Growth hacking'],
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      )
    },
    {
      id: '3',
      title: 'Brand Messaging',
      description: 'Define your unique voice, mission, and core value propositions to differentiate your brand in a crowded market.',
      outcome: 'Cohesive identity & better recall',
      features: ['Brand positioning', 'Voice guidelines', 'Messaging framework', 'Value props'],
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
        </svg>
      )
    },
    {
      id: '4',
      title: 'Social Media',
      description: 'Engaging storytelling for LinkedIn, Twitter, and Instagram that builds vibrant communities and drives conversations.',
      outcome: '3x higher engagement rates',
      features: ['Content calendar', 'Community mgmt', 'Viral campaigns', 'Influencer outreach'],
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    },
    {
      id: '5',
      title: 'Email Marketing',
      description: 'Psychological-led email funnels and sequences that turn passive subscribers into loyal, paying customers.',
      outcome: '25% conversion improvement',
      features: ['Drip campaigns', 'Segmentation', 'Automation', 'A/B testing'],
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      id: '6',
      title: 'Analytics & Insights',
      description: 'Data-driven insights and performance tracking to optimize campaigns and maximize ROI across all channels.',
      outcome: 'Data-backed decision making',
      features: ['Dashboard setup', 'KPI tracking', 'Reports', 'Optimization'],
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      )
    }
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { 
      y: 50, 
      opacity: 0,
      scale: 0.95
    },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1] // Custom ease curve for smooth animation
      }
    },
    hover: {
      y: -10,
      scale: 1.02,
      borderColor: "rgba(147, 51, 234, 0.5)",
      boxShadow: "0 25px 50px rgba(147, 51, 234, 0.25)",
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  const featuresVariants = {
    hidden: { 
      height: 0, 
      opacity: 0,
      marginBottom: 0
    },
    visible: {
      height: "auto",
      opacity: 1,
      marginBottom: 24,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    }
  };

  const iconVariants = {
    initial: { rotate: 0 },
    hover: { 
      rotate: 360,
      transition: {
        duration: 0.6,
        ease: "easeInOut"
      }
    }
  };

  const handleMouseEnter = (id: string) => {
    if (isHoverEnabled) {
      setActiveService(id);
    }
  };

  const handleMouseLeave = () => {
    if (isHoverEnabled) {
      setActiveService(null);
    }
  };

  const handleCardClick = (id: string) => {
    if (!isHoverEnabled) {
      setActiveService(activeService === id ? null : id);
    }
  };

  return (
    <section id="services" className="relative py-20 md:py-32 overflow-hidden">
      {/* Animated Background Effects */}
      <motion.div 
        className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:64px_64px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      />
      
      <motion.div 
        className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[150px] pointer-events-none"
        animate={{
          x: [0, 30, 0],
          y: [0, -20, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
      />
      
      <motion.div 
        className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-pink-600/10 rounded-full blur-[150px] pointer-events-none"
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
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-16 sm:mb-20">
          <motion.span 
            className="inline-block px-4 py-2 bg-purple-600/10 border border-purple-500/20 rounded-full text-sm font-bold uppercase tracking-wider text-purple-400 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            whileHover={{ scale: 1.05 }}
          >
            Services
          </motion.span>
          
          <motion.h2 
            className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6 leading-[1.1]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Solutions Tailored for{" "}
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
              Growth
            </motion.span>
          </motion.h2>
          
          <motion.p 
            className="text-lg sm:text-xl text-zinc-400 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Comprehensive marketing and content services designed to move the needle on your most important KPIs.
          </motion.p>
        </div>

        {/* Services Grid */}
        <motion.div 
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={hasAnimated ? "visible" : "hidden"}
          viewport={{ once: true, amount: 0.1 }}
        >
          {services.map((service, index) => {
            const isActive = activeService === service.id;
            
            return (
              <motion.div
                key={service.id}
                custom={index}
                variants={cardVariants}
                initial="hidden"
                animate={hasAnimated ? "visible" : "hidden"}
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                whileHover={isHoverEnabled ? "hover" : undefined}
                onClick={() => handleCardClick(service.id)}
                onMouseEnter={() => handleMouseEnter(service.id)}
                onMouseLeave={handleMouseLeave}
                className="relative bg-gradient-to-br from-zinc-900/80 to-zinc-900/40 backdrop-blur-xl border border-white/5 rounded-3xl p-8 cursor-pointer overflow-hidden group"
                style={{
                  height: isActive ? "500px" : "300px",
                  transition: "height 0.4s cubic-bezier(0.16, 1, 0.3, 1)"
                }}
              >
                {/* Active Gradient Overlay */}
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-br from-purple-600/5 via-pink-600/5 to-purple-600/5 rounded-3xl"
                  initial={false}
                  animate={{ opacity: isActive ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                />

                {/* Animated Border */}
                <motion.div 
                  className="absolute inset-0 rounded-3xl border-2 border-transparent"
                  initial={false}
                  animate={{ 
                    borderColor: isActive ? 'rgba(147, 51, 234, 0.3)' : 'rgba(255, 255, 255, 0.05)'
                  }}
                  transition={{ duration: 0.3 }}
                />

                <div className="relative h-full flex flex-col">
                  {/* Icon */}
                  <motion.div 
                    className="mb-6 p-4 w-16 inline-flex bg-purple-600/10 rounded-2xl text-purple-400"
                    variants={iconVariants}
                    whileHover="hover"
                    animate={isActive ? "hover" : "initial"}
                  >
                    {service.icon}
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-purple-400 transition-colors duration-300">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-zinc-400 leading-relaxed mb-6 flex-grow">
                    {service.description}
                  </p>

                  {/* Features List */}
                  <AnimatePresence mode="wait">
                    {isActive && (
                      <motion.div
                        key="features"
                        variants={featuresVariants}
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        className="overflow-hidden"
                      >
                        <div className="space-y-2">
                          {service.features.map((feature, idx) => (
                            <motion.div 
                              key={idx}
                              className="flex items-center gap-2 text-sm text-zinc-500"
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: idx * 0.1 }}
                            >
                              <svg className="w-4 h-4 text-purple-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                              <span>{feature}</span>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Outcome Badge */}
                  <div className="pt-6 border-t border-white/5 mt-auto">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-xs uppercase tracking-wider text-purple-400 font-bold block mb-1">
                          Expected Outcome
                        </span>
                        <p className="text-sm font-semibold text-white">
                          {service.outcome}
                        </p>
                      </div>
                      <motion.svg
                        className="w-6 h-6 text-purple-400"
                        animate={{ 
                          x: isActive ? 0 : 5,
                          opacity: isActive ? 1 : 0.5
                        }}
                        transition={{ duration: 0.3 }}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </motion.svg>
                    </div>
                  </div>
                </div>

                {/* Hover Indicator */}
                <motion.div 
                  className="absolute bottom-4 right-4 text-xs text-purple-400 font-medium"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: isActive ? 1 : 0 }}
                >
                  {isHoverEnabled ? 'Hovering' : 'Tap for details'}
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div 
          className="mt-16 sm:mt-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <motion.p 
            className="text-zinc-400 mb-6 text-lg"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7 }}
          >
            Need a custom solution tailored to your specific needs?
          </motion.p>
          <motion.a
            href="#contact"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold rounded-2xl transition-all duration-300 shadow-lg shadow-purple-600/30 hover:shadow-xl hover:shadow-purple-600/50 relative overflow-hidden group"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.9 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.span
              className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0"
              initial={{ x: "-100%" }}
              whileHover={{ x: "100%" }}
              transition={{ duration: 0.6 }}
            />
            <span className="relative z-10">Discuss Your Project</span>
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
    </section>
  );
};

export default Services;