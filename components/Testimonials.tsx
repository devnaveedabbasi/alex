import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AOS from 'aos';
import 'aos/dist/aos.css';

interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
  rating: number;
  metric?: string;
}

const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Initialize AOS and check mobile
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      offset: 50,
      delay: 0,
    });

    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);
    
    return () => window.removeEventListener('resize', checkIsMobile);
  }, []);

  const testimonials: Testimonial[] = [
    {
      id: '1',
      name: 'Sarah Chen',
      role: 'CEO',
      company: 'Nexus Tech',
      content: "Alex's strategy transformed how we communicate our value. Our conversion rates jumped 40% in just three months. A true professional who understands both the art and science of marketing.",
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
      rating: 5,
      metric: '40% ↑ Conversions'
    },
    {
      id: '2',
      name: 'James Wilson',
      role: 'Marketing Director',
      company: 'Velocity Global',
      content: "The best content writer we've ever worked with. The depth of research and the quality of prose is exceptional. Alex doesn't just write; they build authority with every word.",
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
      rating: 5,
      metric: '300% ↑ Engagement'
    },
    {
      id: '3',
      name: 'Elena Rodriguez',
      role: 'Founder',
      company: 'Quark AI',
      content: "We needed a complete brand messaging overhaul for our Series B launch. Alex delivered a framework that resonated perfectly with our investors and customers alike.",
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
      rating: 5,
      metric: 'Series B Success'
    },
    {
      id: '4',
      name: 'Michael Park',
      role: 'VP of Growth',
      company: 'Lumina Labs',
      content: "Working with Alex was a game-changer for our content strategy. The ROI was visible within weeks, and our brand voice finally felt authentic and powerful.",
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
      rating: 5,
      metric: '250% ↑ ROI'
    },
    {
      id: '5',
      name: 'Sophia Martinez',
      role: 'CMO',
      company: 'Orbit Ventures',
      content: "Alex's ability to understand our target audience and craft messages that resonate is unmatched. Our email open rates doubled and sales followed suit.",
      avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop',
      rating: 5,
      metric: '2x Email Opens'
    },
    {
      id: '6',
      name: 'David Kim',
      role: 'Product Lead',
      company: 'Vertex Software',
      content: "From positioning to execution, Alex brought clarity to our messaging chaos. The content quality and strategic thinking exceeded all expectations.",
      avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=400&h=400&fit=crop',
      rating: 5,
      metric: '5x Lead Quality'
    }
  ];

  // Framer Motion Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { 
      y: 40, 
      opacity: 0,
      scale: 0.95 
    },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  const featuredVariants = {
    hidden: { 
      scale: 0.95, 
      opacity: 0,
      y: 30 
    },
    visible: {
      scale: 1,
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const testimonialCardVariants = {
    hidden: { 
      opacity: 0,
      y: 20 
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    },
    hover: {
      y: -8,
      scale: 1.02,
      borderColor: "rgba(147, 51, 234, 0.3)",
      boxShadow: "0 20px 40px rgba(147, 51, 234, 0.15)",
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  const badgeVariants = {
    hidden: { 
      scale: 0,
      opacity: 0 
    },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 20
      }
    }
  };

  const handleTestimonialClick = (testimonialId: string) => {
    const newIndex = testimonials.findIndex(t => t.id === testimonialId);
    setActiveIndex(newIndex);
  };

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  // Auto rotate testimonials
  useEffect(() => {
    if (!isMobile) {
      const interval = setInterval(() => {
        nextTestimonial();
      }, 5000);
      
      return () => clearInterval(interval);
    }
  }, [isMobile]);

  return (
    <section id="testimonials" className="relative py-20 sm:py-28 lg:py-36 overflow-hidden">
      {/* Background Effects */}
      <motion.div 
        className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:64px_64px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      />
      
      <motion.div 
        className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[150px] pointer-events-none"
        animate={{
          x: [0, 20, 0],
          y: [0, -15, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear"
        }}
      />
      
      <motion.div 
        className="absolute bottom-1/4 right-1/3 w-[600px] h-[600px] bg-pink-600/10 rounded-full blur-[150px] pointer-events-none"
        animate={{
          x: [0, -15, 0],
          y: [0, 15, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <motion.div 
          className="text-center max-w-4xl mx-auto mb-16 sm:mb-20"
          data-aos="fade-up"
          data-aos-delay="100"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <motion.span 
            className="inline-block px-4 py-2 bg-purple-600/10 border border-purple-500/20 rounded-full text-sm font-bold uppercase tracking-wider text-purple-400 mb-6"
            variants={badgeVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Client Success Stories
          </motion.span>
          
          <motion.h2 
            className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6 leading-[1.1]"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            What People Say About{" "}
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
              My Work
            </motion.span>
          </motion.h2>
          
          <motion.p 
            className="text-lg sm:text-xl text-zinc-400 leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Real results from real clients who trusted me to transform their marketing strategy.
          </motion.p>
        </motion.div>

        {/* Featured Testimonial (Large) */}
        <motion.div 
          className="max-w-5xl mx-auto mb-16"
          data-aos="fade-up"
          data-aos-delay="200"
          variants={featuredVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div className="relative" whileHover={{ scale: 1.005 }} transition={{ duration: 0.3 }}>
            <motion.div 
              className="absolute -inset-1 bg-gradient-to-r from-purple-600/20 via-pink-600/20 to-purple-600/20 rounded-3xl blur-xl"
              animate={{
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            
            <motion.div 
              className="relative bg-gradient-to-br from-zinc-900/90 to-zinc-900/70 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 sm:p-12 shadow-2xl overflow-hidden"
              whileHover={{ borderColor: "rgba(147, 51, 234, 0.3)" }}
              transition={{ duration: 0.3 }}
            >
              {/* Animated Background Pattern */}
              <motion.div 
                className="absolute inset-0 opacity-5"
                style={{
                  backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                  backgroundSize: '40px 40px',
                }}
                animate={{
                  backgroundPosition: ['0px 0px', '40px 40px'],
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
              
              {/* Quote Icon */}
              <motion.div 
                className="absolute top-8 left-8 text-purple-500/20 text-6xl font-serif"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                "
              </motion.div>
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className="relative"
                >
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-8">
                    <motion.img
                      src={testimonials[activeIndex].avatar}
                      alt={testimonials[activeIndex].name}
                      className="w-20 h-20 rounded-2xl object-cover ring-4 ring-purple-500/20"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.3 }}
                    />
                    
                    <div className="flex-1">
                      <motion.h3 
                        className="text-2xl font-bold text-white mb-2"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                      >
                        {testimonials[activeIndex].name}
                      </motion.h3>
                      <motion.p 
                        className="text-sm text-zinc-400 uppercase tracking-wider font-bold mb-3"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 }}
                      >
                        {testimonials[activeIndex].role} @ {testimonials[activeIndex].company}
                      </motion.p>
                      <motion.div 
                        className="flex gap-1"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                      >
                        {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                          <motion.svg 
                            key={i} 
                            className="w-5 h-5 text-yellow-500 fill-current"
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ delay: 0.2 + (i * 0.05), type: "spring" }}
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </motion.svg>
                        ))}
                      </motion.div>
                    </div>

                    {testimonials[activeIndex].metric && (
                      <motion.div 
                        className="px-6 py-3 bg-purple-600/10 border border-purple-500/20 rounded-xl"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.25, type: "spring" }}
                        whileHover={{ scale: 1.05 }}
                      >
                        <div className="text-2xl font-black bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                          {testimonials[activeIndex].metric}
                        </div>
                      </motion.div>
                    )}
                  </div>

                  <motion.p 
                    className="text-xl text-zinc-300 leading-relaxed italic mb-8"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    "{testimonials[activeIndex].content}"
                  </motion.p>

                  {/* Navigation Dots */}
                  <motion.div 
                    className="flex justify-center gap-2"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    {testimonials.map((_, idx) => (
                      <motion.button
                        key={idx}
                        onClick={() => setActiveIndex(idx)}
                        className={`transition-all duration-300 rounded-full ${
                          idx === activeIndex
                            ? 'w-8 h-2 bg-gradient-to-r from-purple-500 to-pink-500'
                            : 'w-2 h-2 bg-zinc-700 hover:bg-zinc-600'
                        }`}
                        aria-label={`View testimonial ${idx + 1}`}
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.9 }}
                      />
                    ))}
                  </motion.div>
                </motion.div>
              </AnimatePresence>

              {/* Next/Prev Buttons */}
              <div className="absolute top-1/2 left-4 right-4 -translate-y-1/2 flex justify-between">
                <motion.button
                  onClick={() => setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
                  className="p-2 rounded-full bg-zinc-800/50 backdrop-blur-sm border border-white/10 hover:bg-purple-600/30 hover:border-purple-500/30 transition-all"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </motion.button>
                <motion.button
                  onClick={nextTestimonial}
                  className="p-2 rounded-full bg-zinc-800/50 backdrop-blur-sm border border-white/10 hover:bg-purple-600/30 hover:border-purple-500/30 transition-all"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Grid of Other Testimonials */}
        <motion.div 
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          data-aos="fade-up"
          data-aos-delay="300"
        >
          {testimonials.filter((_, idx) => idx !== activeIndex).slice(0, 6).map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              variants={testimonialCardVariants}
              onClick={() => handleTestimonialClick(testimonial.id)}
              className="group relative bg-gradient-to-br from-zinc-900/80 to-zinc-900/40 backdrop-blur-xl border border-white/5 rounded-2xl p-6 hover:border-purple-500/30 transition-all duration-300 cursor-pointer overflow-hidden"
              whileHover="hover"
              custom={index}
            >
              {/* Hover Gradient */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-br from-purple-600/0 via-pink-600/0 to-purple-600/0 group-hover:from-purple-600/5 group-hover:via-pink-600/5 group-hover:to-purple-600/5 rounded-2xl"
                initial={false}
                animate={{ 
                  backgroundPosition: ['0% 0%', '100% 100%'],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
                style={{
                  backgroundSize: '200% 200%',
                }}
              />
              
              <div className="relative">
                <motion.div 
                  className="flex items-center gap-3 mb-4"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <motion.img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-xl object-cover ring-2 ring-white/10 group-hover:ring-purple-500/30 transition-all"
                    whileHover={{ scale: 1.1, rotate: 3 }}
                    transition={{ duration: 0.3 }}
                  />
                  <div className="flex-1">
                    <h4 className="font-bold text-white text-sm">{testimonial.name}</h4>
                    <p className="text-xs text-zinc-500 uppercase tracking-wider">
                      {testimonial.role}
                    </p>
                  </div>
                  {testimonial.metric && (
                    <motion.div 
                      className="text-xs font-bold text-purple-400 bg-purple-600/10 px-2 py-1 rounded-lg"
                      whileHover={{ scale: 1.1 }}
                    >
                      {testimonial.metric.split(' ')[0]}
                    </motion.div>
                  )}
                </motion.div>

                <motion.p 
                  className="text-sm text-zinc-400 leading-relaxed line-clamp-4 mb-4"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.1 }}
                >
                  "{testimonial.content}"
                </motion.p>

                <motion.div 
                  className="flex items-center justify-between"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.2 }}
                >
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <motion.svg 
                        key={i} 
                        className="w-4 h-4 text-yellow-500 fill-current"
                        whileHover={{ scale: 1.2, rotate: 360 }}
                        transition={{ duration: 0.3 }}
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </motion.svg>
                    ))}
                  </div>
                  <motion.svg
                    className="w-5 h-5 text-purple-400"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.3 }}
                    animate={{ 
                      x: [0, 5, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.2
                    }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </motion.svg>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust Badges */}
        <motion.div 
          className="mt-20 text-center"
          data-aos="fade-up"
          data-aos-delay="400"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.p 
            className="text-sm uppercase tracking-wider text-zinc-500 font-bold mb-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Trusted by Leading Brands
          </motion.p>
          <motion.div 
            className="flex flex-wrap justify-center items-center gap-8 sm:gap-12 opacity-40 grayscale"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {['NEXUS', 'VELOCITY', 'QUARK', 'LUMINA', 'ORBIT', 'VERTEX'].map((brand, idx) => (
              <motion.span 
                key={idx}
                variants={itemVariants}
                className="text-xl sm:text-2xl font-black tracking-tight text-white"
                whileHover={{ 
                  scale: 1.1,
                  opacity: 1,
                  filter: "grayscale(0)",
                  color: "#a855f7"
                }}
                transition={{ duration: 0.3 }}
              >
                {brand}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;