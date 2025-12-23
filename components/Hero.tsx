import React from "react";

const Hero: React.FC = () => {
  return (
    <div className="relative max-w-[95%] mx-auto min-h-screen flex items-center pt-24 pb-12 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-[5%] left-[-10%] w-[60%] h-[60%] bg-brand-accent/5 rounded-full blur-[180px] animate-pulse-slow pointer-events-none" />
      <div className="absolute bottom-[5%] right-[-5%] w-[40%] h-[40%] bg-indigo-500/5 rounded-full blur-[180px] pointer-events-none" />

      {/* Refined Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-8">
          {/* Content Column */}
          <div
            className="w-full mt-4 lg:w-3/5"
            data-aos="fade-right"
            data-aos-duration="1000"
          >
            <h1 className="text-5xl md:text-6xl xl:text-7xl font-display font-bold leading-[1.05] mb-8 tracking-tighter">
              Maketing{" "}
              <span className="text-gradient">Expert & Content Strategist</span>
              .
            </h1>

            <p className="text-lg md:text-xl text-zinc-400 font-light max-w-xl mb-12 leading-relaxed">
              I partner with high-growth startups to architect conversion-driven
              narratives that turn cold audiences into brand evangelists.
            </p>

            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
              <a
                href="#contact"
                className="group relative w-full sm:w-auto overflow-hidden px-10 py-5 bg-white text-black font-bold rounded-2xl transition-all text-center flex items-center justify-center space-x-2"
              >
                <span className="relative z-10">Get Your Strategy</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 relative z-10 transition-transform group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
                <div className="absolute inset-0 bg-brand-accent transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </a>
              <a
                href="#services"
                className="w-full sm:w-auto px-10 py-5 border border-white/10 hover:border-brand-accent/50 text-white font-bold rounded-2xl transition-all text-center bg-white/5 backdrop-blur-sm"
              >
                The Process
              </a>
            </div>

            <div className="mt-20">
              <p className="text-[10px] font-black tracking-[0.4em] uppercase text-zinc-600 mb-6">
                Strategic Partnerships
              </p>
              <div className="flex flex-wrap gap-10 items-center opacity-30 grayscale hover:opacity-70 transition-all duration-500">
                <span className="text-xl font-display font-black tracking-tighter">
                  LUMINA
                </span>
                <span className="text-xl font-display font-black tracking-tighter">
                  NEXUS
                </span>
                <span className="text-xl font-display font-black tracking-tighter">
                  VERTEX
                </span>
                <span className="text-xl font-display font-black tracking-tighter">
                  ORBIT
                </span>
              </div>
            </div>
          </div>

          {/* Profile Column */}
          <div
            className="w-full lg:w-2/5 flex justify-center lg:justify-end"
            data-aos="fade-left"
            data-aos-duration="1000"
            data-aos-delay="200"
          >
            <div className="relative">
              {/* Background Geometry */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-white/5 rounded-full pointer-events-none" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] border border-white/[0.02] rounded-full pointer-events-none" />

              {/* Profile Image Container */}
              <div className="relative z-10 w-72 h-96 md:w-80 md:h-[480px] rounded-3xl overflow-hidden glass-card p-2 group">
                <div className="absolute inset-0 bg-brand-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10 pointer-events-none" />
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800&h=1000"
                  alt="Alex Sezun Professional"
                  className="w-full h-full object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-1000 ease-in-out scale-105 group-hover:scale-100"
                />
              </div>

              {/* Floating Stat Pills */}
              <div className="absolute -top-6 -right-12 glass-card px-6 py-4 rounded-2xl animate-bounce-slow z-20">
                <div className="text-2xl font-display font-bold text-white">
                  125%
                </div>
                <div className="text-[10px] uppercase tracking-widest text-brand-muted">
                  Avg. ROI Lift
                </div>
              </div>

              <div className="absolute bottom-12 -left-16 glass-card px-6 py-4 rounded-2xl z-20 hidden md:block">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-xs font-bold uppercase tracking-widest text-white">
                    Active Strategist
                  </span>
                </div>
              </div>

              <div className="absolute -bottom-8 right-4 glass-card p-5 rounded-2xl z-20 max-w-[180px]">
                <p className="text-[11px] font-medium leading-relaxed text-zinc-300">
                  "Expertise in bridging the gap between{" "}
                  <span className="text-brand-accent">creative narrative</span>{" "}
                  and hard data."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
