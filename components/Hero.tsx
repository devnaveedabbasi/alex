import React from "react";

const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-20 border-b border-gray-900 overflow-hidden"
    >
      <div className="absolute top-[10%] left-[-15%] w-[60%] h-[60%] bg-purple-600/5 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[45%] h-[45%] bg-indigo-500/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-10 sm:gap-12 lg:gap-16">
          
          {/* TEXT CONTENT */}
          <div className="w-full lg:w-3/5 text-center lg:text-left">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.1] mb-6 sm:mb-8">
              Marketing{" "}
              <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
                Expert & Content Strategist
              </span>
            </h1>

            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-zinc-400 max-w-2xl mx-auto lg:mx-0 mb-8 sm:mb-10 lg:mb-12 leading-relaxed">
              I partner with high-growth startups to build conversion-focused
              content systems that turn attention into revenue.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 justify-center lg:justify-start">
              <a
                href="#contact"
                className="group relative overflow-hidden px-8 sm:px-10 py-4 sm:py-5 rounded-2xl font-bold text-center flex items-center justify-center gap-2 bg-white text-black transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/20"
              >
                <span className="absolute inset-0 bg-purple-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                <span className="relative z-10 group-hover:text-white transition-colors text-sm sm:text-base">
                  Get Your Strategy
                </span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 sm:h-5 sm:w-5 relative z-10 transition-all duration-300 group-hover:translate-x-1 group-hover:text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>

              <a
                href="#services"
                className="px-8 sm:px-10 py-4 sm:py-5 border border-white/10 hover:border-purple-500/50 text-white font-bold rounded-2xl bg-white/5 backdrop-blur-sm transition-all duration-200 text-center text-sm sm:text-base hover:bg-white/10"
              >
                The Process
              </a>
            </div>

            <div className="mt-12 sm:mt-14 lg:mt-16">
              <p className="text-[9px] sm:text-[10px] font-black tracking-[0.3em] sm:tracking-[0.35em] uppercase text-zinc-600 mb-5 sm:mb-6">
                Strategic Partnerships
              </p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-6 sm:gap-8 lg:gap-10 items-center opacity-30 grayscale hover:opacity-70 transition-all duration-500">
                {["LUMINA", "NEXUS", "VERTEX", "ORBIT"].map((brand) => (
                  <span key={brand} className="text-base sm:text-lg md:text-xl font-black tracking-tight">
                    {brand}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* PROFILE IMAGE */}
          <div className="w-full lg:w-2/5 flex justify-center lg:justify-end mt-8 lg:mt-0">
            <div className="relative">
              {/* Desktop Rings */}
              <div className="hidden sm:block absolute inset-[-15%] rounded-full border border-white/5 pointer-events-none" />
              <div className="hidden sm:block absolute inset-[-30%] rounded-full border border-white/[0.02] pointer-events-none" />

              {/* Mobile: Circular Image */}
              <div className="sm:hidden relative">
                <div className="w-48 h-48 rounded-full overflow-hidden ring-4 ring-white/5 ring-offset-4 ring-offset-zinc-950 group">
                  <div className="absolute inset-0 bg-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10 pointer-events-none" />
                  <img
                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800&h=1000"
                    alt="Professional Marketing Expert"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 scale-110 group-hover:scale-100 transition-all duration-1000 ease-out"
                  />
                </div>

                {/* Mobile Stats */}
                <div className="absolute -top-3 -right-3 bg-zinc-900/90 backdrop-blur-xl border border-white/10 px-4 py-2.5 rounded-xl z-20 shadow-xl">
                  <div className="text-lg font-bold text-white">125%</div>
                  <div className="text-[8px] uppercase tracking-wider text-zinc-400">ROI Lift</div>
                </div>

                <div className="absolute -bottom-3 -left-3 bg-zinc-900/90 backdrop-blur-xl border border-white/10 px-3 py-2 rounded-xl z-20 shadow-xl">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-[9px] font-bold uppercase tracking-wider text-white">Active</span>
                  </div>
                </div>
              </div>

              {/* Desktop/Tablet: Rectangular Image */}
              <div className="hidden sm:block relative z-10 w-64 h-80 sm:w-72 sm:h-96 md:w-80 md:h-[480px] rounded-3xl overflow-hidden bg-zinc-900/50 backdrop-blur-sm border border-white/10 p-2 group shadow-2xl">
                <div className="absolute inset-0 bg-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10 pointer-events-none" />
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800&h=1000"
                  alt="Professional Marketing Expert"
                  className="w-full h-full object-cover rounded-2xl grayscale group-hover:grayscale-0 scale-105 group-hover:scale-100 transition-all duration-1000 ease-out"
                />
              </div>

              {/* Desktop Stat Pills */}
              <div className="hidden sm:block absolute -top-6 -right-6 md:-right-8 bg-zinc-900/90 backdrop-blur-xl border border-white/10 px-5 md:px-6 py-3 md:py-4 rounded-2xl z-20 shadow-2xl">
                <div className="text-xl md:text-2xl font-bold text-white">125%</div>
                <div className="text-[9px] md:text-[10px] uppercase tracking-widest text-zinc-400">Avg ROI Lift</div>
              </div>

              <div className="hidden md:block absolute bottom-8 md:bottom-10 -left-8 md:-left-10 bg-zinc-900/90 backdrop-blur-xl border border-white/10 px-4 md:px-5 py-2.5 md:py-3 rounded-2xl z-20 shadow-2xl">
                <div className="flex items-center gap-2 md:gap-3">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-white">Active Strategist</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
