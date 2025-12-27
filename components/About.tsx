import React from "react";
import CountUp from 'react-countup';
import { useEffect, useState, useRef } from 'react';

const About: React.FC = () => {
  const stats = [
    { number: 150, label: 'Projects Completed', suffix: '+' },
    { number: 10000000, label: 'Organic Impressions', suffix: '+' },
    { number: 500, label: 'Avg Client ROI', suffix: '%' },    { number: 12, label: 'Industry Awards', suffix: '+' },

  ];

  const [animateStats, setAnimateStats] = useState(false);
  const statsRef = useRef<HTMLDivElement | null>(null);

  // Intersection Observer to trigger animation on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setAnimateStats(true);
          observer.disconnect();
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

  return (
    <section id="about" className="relative py-16  overflow-hidden">
      {/* Background Effects */}
      {/* <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:64px_64px]" /> */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left: Image Section */}
          <div className="order-2 lg:order-1">
            <div className="relative max-w-xl mx-auto lg:mx-0">
              {/* Decorative Frames */}
              <div className="absolute -top-6 -left-6 w-full h-full border-2 border-purple-500/20 rounded-3xl pointer-events-none" />
              <div className="absolute -bottom-6 -right-6 w-full h-full border border-white/5 rounded-3xl pointer-events-none" />

              {/* Main Image Container */}
              <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-zinc-900/80 to-zinc-900/40 backdrop-blur-xl border border-white/10 p-3 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800&h=1000"
                  alt="Alex Sezun - Marketing Expert"
                  className="rounded-2xl w-full object-cover aspect-[4/5] grayscale hover:grayscale-0 transition-all duration-1000 scale-105 hover:scale-100"
                />
                
                {/* Overlay on hover */}
                <div className="absolute inset-3 rounded-2xl bg-gradient-to-t from-purple-600/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
              </div>

              {/* Floating Badge */}
              <div className="absolute top-8 -right-6 bg-gradient-to-br from-zinc-900/95 to-zinc-900/80 backdrop-blur-xl border border-purple-500/20 px-6 py-4 rounded-2xl shadow-2xl hidden md:block animate-pulse">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-zinc-400">Status</div>
                    <div className="text-sm font-bold text-white">Available</div>
                  </div>
                </div>
              </div>

              {/* Bottom Badge */}
              <div className="absolute -bottom-8 left-8 bg-gradient-to-br from-zinc-900/95 to-zinc-900/80 backdrop-blur-xl border border-white/10 px-6 py-4 rounded-2xl shadow-2xl hidden sm:block">
                <div className="text-3xl font-black text-white mb-1">125%</div>
                <div className="text-xs font-bold uppercase tracking-wider text-zinc-400">Avg ROI Increase</div>
              </div>
            </div>
          </div>

          {/* Right: Content Section */}
          <div className="order-1 lg:order-2">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-600/10 border border-purple-500/20 rounded-full mb-6">
              <span className="text-sm font-bold uppercase tracking-wider text-purple-400">
                About Me
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6 leading-[1.1]">
              Strategy that{" "}
              <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
                Outperforms
              </span>
            </h2>

            {/* Description */}
            <div className="space-y-6 text-lg text-zinc-400 leading-relaxed mb-10">
              <p>
                I'm <span className="text-white font-semibold">Alex Sezun</span>, a marketing strategist who transforms ambitious brands into industry leaders. In a world of fleeting attention, I build sustainable growth engines that generate lasting authority.
              </p>
              <p>
                With over 8 years in growth marketing, I've mastered the intersection of{" "}
                <span className="text-purple-400 font-semibold">compelling storytelling</span> and{" "}
                <span className="text-purple-400 font-semibold">data-driven optimization</span>. The result? Campaigns that don't just perform—they dominate.
              </p>
            </div>

            {/* Stats Grid */}
        <div ref={statsRef} className="grid grid-cols-2 gap-10     mb-12">
      {stats.map((stat, idx) => (
        <div key={idx} className="text-center lg:text-left">
          <div className="text-3xl sm:text-4xl font-black mb-2">
          {/* <div className="text-3xl sm:text-4xl font-black bg-gradient-to-r z-40 from-purple-400 to-pink-500 bg-clip-text text-transparent mb-2"> */}
            {animateStats ? (
              <CountUp end={stat.number} duration={2} separator="," />
            ) : (
              0
            )}
            {stat.suffix}
          </div>
          <div className="text-xs sm:text-sm text-zinc-500 font-bold uppercase tracking-wider">
            {stat.label}
          </div>
        </div>
      ))}
    </div>

            {/* CTA Button */}
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold rounded-2xl transition-all duration-300 shadow-lg shadow-purple-600/30 hover:shadow-xl hover:shadow-purple-600/50 hover:scale-105"
            >
              <span>Let's Work Together</span>
              <svg
                className="w-5 h-5 transition-transform group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>

        {/* Expertise Section */}
        <div className="mt-24 sm:mt-32">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-purple-600/10 border border-purple-500/20 rounded-full text-sm font-bold uppercase tracking-wider text-purple-400 mb-6">
              My Approach
            </span>
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">
              How I Drive <span className="text-purple-400">Results</span>
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {expertise.map((item, idx) => (
              <div
                key={idx}
                className="group relative bg-gradient-to-br from-zinc-900/80 to-zinc-900/40 backdrop-blur-xl border border-white/5 rounded-2xl p-8 hover:border-purple-500/30 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/10"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/0 to-pink-600/0 group-hover:from-purple-600/5 group-hover:to-pink-600/5 rounded-2xl transition-all duration-500" />
                
                <div className="relative">
                  <div className="text-6xl font-black text-purple-500/20 mb-4 group-hover:text-purple-500/30 transition-colors">
                    {item.number}
                  </div>
                  
                  <h4 className="text-xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors">
                    {item.title}
                  </h4>
                  
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Hover Arrow */}
                <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                  <svg className="w-6 h-6 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};



export default About;