import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AOS from 'aos';
import 'aos/dist/aos.css';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  });

  const [focused, setFocused] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Initialize AOS
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      offset: 50,
    });
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log("Form submitted:", formData);
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // Reset form after submission
      setTimeout(() => {
        setFormData({
          name: "",
          email: "",
          service: "",
          message: "",
        });
        setIsSubmitted(false);
      }, 3000);
    }, 1500);
  };

  // Animation Variants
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

  const itemVariants = {
    hidden: { 
      y: 30, 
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

  const inputVariants = {
    initial: { scale: 1, borderColor: "rgba(255, 255, 255, 0.1)" },
    focus: { 
      scale: 1.02,
      borderColor: "rgba(147, 51, 234, 1)",
      boxShadow: "0 0 0 3px rgba(147, 51, 234, 0.2)",
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 20
      }
    }
  };

  const buttonVariants = {
    initial: { scale: 1 },
    hover: { 
      scale: 1.05,
      boxShadow: "0 20px 40px rgba(147, 51, 234, 0.4)",
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 25
      }
    },
    tap: { scale: 0.98 },
    loading: {
      scale: [1, 1.02, 1],
      transition: {
        duration: 1.5,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const successVariants = {
    hidden: { 
      scale: 0.8,
      opacity: 0,
      y: 20 
    },
    visible: {
      scale: 1,
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 25
      }
    }
  };

  const floatingIconVariants = {
    float: {
      y: [0, -10, 0],
      rotate: [0, 5, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const backgroundVariants = {
    animate: {
      x: [0, 100, 0],
      y: [0, -50, 0],
      transition: {
        duration: 20,
        repeat: Infinity,
        ease: "linear"
      }
    }
  };

  return (
    <section id="contact" className="relative py-10 sm:py-28 lg:py-36 overflow-hidden">
      {/* Animated Background Effects */}
      <motion.div 
        className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:64px_64px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      />
      
      <motion.div 
        className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[150px] pointer-events-none"
        variants={backgroundVariants}
        animate="animate"
      />
      
      <motion.div 
        className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-pink-600/15 rounded-full blur-[150px] pointer-events-none"
        animate={{
          x: [0, -50, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      {/* Floating Icons */}
      <motion.div 
        className="absolute top-20 left-10 text-purple-400/20 text-6xl"
        variants={floatingIconVariants}
        animate="float"
      >
        ✉️
      </motion.div>
      
      <motion.div 
        className="absolute top-1/3 right-20 text-pink-400/20 text-5xl"
        variants={floatingIconVariants}
        animate="float"
        transition={{ delay: 0.5 }}
      >
        💬
      </motion.div>
      
      <motion.div 
        className="absolute bottom-1/4 left-1/4 text-purple-400/20 text-4xl"
        variants={floatingIconVariants}
        animate="float"
        transition={{ delay: 1 }}
      >
        📱
      </motion.div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <motion.div 
          className="text-center max-w-4xl mx-auto mb-16 sm:mb-20"
          data-aos="fade-up"
          data-aos-delay="100"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.div 
            className="inline-flex items-center gap-2 px-4 py-2 bg-purple-600/10 border border-purple-500/20 rounded-full mb-8"
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
          >
            <motion.span 
              className="w-2 h-2 bg-purple-500 rounded-full"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.5, 1, 0.5]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <span className="text-sm font-bold uppercase tracking-wider text-purple-400">
              Let's Work Together
            </span>
          </motion.div>
          
          <motion.h2 
            className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6 leading-[1.05]"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Let's Create Something{" "}
            <motion.span 
              className="block mt-2 bg-gradient-to-r from-purple-400 via-pink-500 to-purple-600 bg-clip-text text-transparent"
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
              Extraordinary
            </motion.span>
          </motion.h2>
          
          <motion.p 
            className="text-lg sm:text-xl text-zinc-400 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Have a project in mind? I'd love to hear about it. Drop me a message and let's make it happen.
          </motion.p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          {/* Contact Form */}
          <motion.div 
            className="relative"
            data-aos="fade-up"
            data-aos-delay="200"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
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
              className="relative bg-gradient-to-br from-zinc-900/90 to-zinc-900/70 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 sm:p-10 lg:p-12 shadow-2xl overflow-hidden"
              variants={itemVariants}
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
              
              <motion.div 
                className="text-center mb-10"
                variants={itemVariants}
              >
                <h3 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  Start Your Project
                </h3>
                <p className="text-zinc-400 text-lg">
                  Fill out the form below and I'll get back to you within 24 hours
                </p>
              </motion.div>

              <form onSubmit={handleSubmit}>
                <motion.div 
                  className="space-y-6"
                  variants={containerVariants}
                >
                  <div className="grid sm:grid-cols-2 gap-6">
                    <motion.div 
                      className="space-y-3"
                      variants={itemVariants}
                    >
                      <label className="block text-sm font-bold text-zinc-300 uppercase tracking-wider">
                        Your Name
                      </label>
                      <motion.input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        onFocus={() => setFocused("name")}
                        onBlur={() => setFocused(null)}
                        placeholder="John Doe"
                        variants={inputVariants}
                        initial="initial"
                        animate={focused === "name" ? "focus" : "initial"}
                        className="w-full bg-zinc-900/60 border border-white/10 rounded-2xl px-6 py-4 text-white text-lg placeholder-zinc-600 focus:outline-none transition-all duration-300"
                        required
                      />
                    </motion.div>

                    <motion.div 
                      className="space-y-3"
                      variants={itemVariants}
                    >
                      <label className="block text-sm font-bold text-zinc-300 uppercase tracking-wider">
                        Email Address
                      </label>
                      <motion.input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        onFocus={() => setFocused("email")}
                        onBlur={() => setFocused(null)}
                        placeholder="john@company.com"
                        variants={inputVariants}
                        initial="initial"
                        animate={focused === "email" ? "focus" : "initial"}
                        className="w-full bg-zinc-900/60 border border-white/10 rounded-2xl px-6 py-4 text-white text-lg placeholder-zinc-600 focus:outline-none transition-all duration-300"
                        required
                      />
                    </motion.div>
                  </div>

                  <motion.div 
                    className="space-y-3"
                    variants={itemVariants}
                  >
                    <label className="block text-sm font-bold text-zinc-300 uppercase tracking-wider">
                      Service Needed
                    </label>
                    <motion.select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      onFocus={() => setFocused("service")}
                      onBlur={() => setFocused(null)}
                      variants={inputVariants}
                      initial="initial"
                      animate={focused === "service" ? "focus" : "initial"}
                      className="w-full bg-zinc-900/60 border border-white/10 rounded-2xl px-6 py-4 text-white text-lg focus:outline-none transition-all duration-300 appearance-none cursor-pointer"
                      required
                    >
                      <option value="">Select a service</option>
                      <option value="content">Content Strategy</option>
                      <option value="growth">Growth Marketing</option>
                      <option value="brand">Brand Messaging</option>
                      <option value="seo">SEO & Analytics</option>
                      <option value="other">Other</option>
                    </motion.select>
                  </motion.div>

                  <motion.div 
                    className="space-y-3"
                    variants={itemVariants}
                  >
                    <label className="block text-sm font-bold text-zinc-300 uppercase tracking-wider">
                      Tell Me About Your Project
                    </label>
                    <motion.textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      onFocus={() => setFocused("message")}
                      onBlur={() => setFocused(null)}
                      rows={6}
                      placeholder="Describe your project, goals, and how I can help..."
                      variants={inputVariants}
                      initial="initial"
                      animate={focused === "message" ? "focus" : "initial"}
                      className="w-full bg-zinc-900/60 border border-white/10 rounded-2xl px-6 py-4 text-white text-lg placeholder-zinc-600 focus:outline-none transition-all duration-300 resize-none"
                      required
                    />
                  </motion.div>

                  {/* Success Message */}
                  <AnimatePresence>
                    {isSubmitted && (
                      <motion.div
                        key="success"
                        variants={successVariants}
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        className="bg-gradient-to-r from-emerald-500/10 to-green-500/10 border border-emerald-500/20 rounded-2xl p-6 text-center"
                      >
                        <motion.svg
                          className="w-16 h-16 text-emerald-400 mx-auto mb-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1, rotate: [0, 360, 0] }}
                          transition={{ duration: 0.5, delay: 0.2 }}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </motion.svg>
                        <h4 className="text-xl font-bold text-white mb-2">Message Sent Successfully!</h4>
                        <p className="text-zinc-300">I'll get back to you within 24 hours.</p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <motion.div variants={itemVariants}>
                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      variants={buttonVariants}
                      initial="initial"
                      whileHover={isSubmitting ? undefined : "hover"}
                      whileTap="tap"
                      animate={isSubmitting ? "loading" : "initial"}
                      className="group relative w-full overflow-hidden bg-gradient-to-r from-purple-600 to-pink-600 disabled:from-zinc-700 disabled:to-zinc-800 disabled:cursor-not-allowed text-white font-bold py-5 px-8 rounded-2xl transition-all duration-300 shadow-2xl shadow-purple-600/30"
                    >
                      <span className="relative z-10 flex items-center justify-center gap-3 text-lg">
                        {isSubmitting ? (
                          <>
                            <motion.div
                              className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            />
                            Sending...
                          </>
                        ) : (
                          <>
                            Send Message
                            <motion.svg
                              className="w-6 h-6"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              animate={{ x: [0, 5, 0] }}
                              transition={{ duration: 1.5, repeat: Infinity }}
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </motion.svg>
                          </>
                        )}
                      </span>
                      
                      {/* Button Gradient Animation */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-pink-600 via-purple-600 to-pink-600"
                        initial={{ x: "-100%" }}
                        animate={{ x: isSubmitting ? "100%" : "100%" }}
                        transition={{
                          duration: isSubmitting ? 2 : 0,
                          repeat: isSubmitting ? Infinity : 0,
                          ease: "linear"
                        }}
                        style={{
                          backgroundSize: "200% 100%",
                        }}
                      />
                    </motion.button>
                  </motion.div>

                  <motion.div 
                    className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6 border-t border-white/5"
                    variants={itemVariants}
                  >
                    <motion.a 
                      href="mailto:hello@alex.com" 
                      className="text-sm text-zinc-400 hover:text-purple-400 transition-colors flex items-center gap-2"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <motion.svg 
                        className="w-5 h-5"
                        fill="none" 
                        viewBox="0 0 24 24" 
                        stroke="currentColor"
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </motion.svg>
                      hello@alex.com
                    </motion.a>
                    <span className="hidden sm:inline w-1 h-1 bg-zinc-700 rounded-full" />
                    <motion.a 
                      href="tel:+1234567890" 
                      className="text-sm text-zinc-400 hover:text-purple-400 transition-colors flex items-center gap-2"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <motion.svg 
                        className="w-5 h-5"
                        fill="none" 
                        viewBox="0 0 24 24" 
                        stroke="currentColor"
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </motion.svg>
                      +1 (234) 567-890
                    </motion.a>
                  </motion.div>
                </motion.div>
              </form>
            </motion.div>
          </motion.div>

          {/* Footer Note */}
          <motion.div 
            className="text-center mt-12 text-zinc-500 text-sm"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            data-aos="fade-up"
            data-aos-delay="400"
          >
            <p>© {new Date().getFullYear()} Alex Marketing. All rights reserved.</p>
            <p className="mt-2">Typically respond within 24 hours</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;