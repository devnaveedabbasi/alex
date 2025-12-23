import React from "react";

const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative mx-auto h-screen flex items-center
                 pt-28 pb-20 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-[10%] left-[-15%] w-[60%] h-[60%] bg-brand-accent/5 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[45%] h-[45%] bg-indigo-500/5 rounded-full blur-[160px] pointer-events-none" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none" />

      <div className="container mx-auto px-6 mt-20 relative z-10">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-16">
          {/* ================= TEXT CONTENT ================= */}
          <div
            className="w-full lg:w-3/5"
            data-aos="fade-right"
            data-aos-duration="1000"
          >
            <h1
              className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl
                           font-display font-bold tracking-tight leading-[1.05] mb-8"
            >
              Marketing{" "}
              <span className="text-gradient">Expert & Content Strategist</span>
            </h1>

            <p
              className="text-base sm:text-lg md:text-xl text-zinc-400
                           max-w-xl mb-12 leading-relaxed"
            >
              I partner with high-growth startups to build conversion-focused
              content systems that turn attention into revenue.
            </p>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-5">
              {/* Primary Button */}
              <a
                href="#contact"
                className="group relative w-full sm:w-auto overflow-hidden
                           px-10 py-5 rounded-2xl font-bold text-center
                           flex items-center justify-center gap-2
                           bg-white text-black transition-colors duration-300"
              >
                <span
                  className="absolute inset-0 bg-brand-accent
                                 translate-y-full group-hover:translate-y-0
                                 transition-transform duration-300 ease-out"
                />

                <span className="relative z-10 group-hover:text-white transition-colors">
                  Get Your Strategy
                </span>

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 relative z-10
                             transition-all duration-300
                             group-hover:translate-x-1 group-hover:text-white"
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
              </a>

              {/* Secondary Button */}
              <a
                href="#services"
                className="w-full sm:w-auto px-10 py-5
                           border border-white/10 hover:border-brand-accent/50
                           text-white font-bold rounded-2xl
                           bg-white/5 backdrop-blur-sm transition-all
                           text-center"
              >
                The Process
              </a>
            </div>

            {/* Logos */}
            <div className="mt-16">
              <p className="text-[10px] font-black tracking-[0.35em] uppercase text-zinc-600 mb-6">
                Strategic Partnerships
              </p>
              <div
                className="flex flex-wrap gap-10 items-center
                              opacity-30 grayscale hover:opacity-70
                              transition-all duration-500"
              >
                {["LUMINA", "NEXUS", "VERTEX", "ORBIT"].map((brand) => (
                  <span
                    key={brand}
                    className="text-xl font-display font-black tracking-tight"
                  >
                    {brand}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* ================= PROFILE IMAGE ================= */}
          <div
            className="w-full lg:w-2/5 flex justify-center lg:justify-end"
            data-aos="fade-left"
            data-aos-duration="1000"
            data-aos-delay="200"
          >
            <div className="relative">
              {/* Rings */}
              <div className="absolute inset-[-15%] rounded-full border border-white/5 pointer-events-none" />
              <div className="absolute inset-[-30%] rounded-full border border-white/[0.02] pointer-events-none" />

              {/* Image */}
              <div
                className="relative z-10 w-72 h-96 sm:w-80 sm:h-[480px]
                              rounded-3xl overflow-hidden glass-card p-2 group"
              >
                <div
                  className="absolute inset-0 bg-brand-accent/10 opacity-0
                                group-hover:opacity-100 transition-opacity
                                duration-700 z-10 pointer-events-none"
                />

                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800&h=1000"
                  alt="Professional Marketing Expert"
                  className="w-full h-full object-cover rounded-2xl
                             grayscale group-hover:grayscale-0
                             scale-105 group-hover:scale-100
                             transition-all duration-1000 ease-out"
                />
              </div>

              {/* Stat Pills */}
              <div
                className="absolute -top-6 -right-8 glass-card px-6 py-4
                              rounded-2xl z-20 hidden sm:block"
              >
                <div className="text-2xl font-display font-bold text-white">
                  125%
                </div>
                <div className="text-[10px] uppercase tracking-widest text-brand-muted">
                  Avg ROI Lift
                </div>
              </div>

              <div
                className="absolute bottom-10 -left-10 glass-card px-5 py-3
                              rounded-2xl z-20 hidden md:block"
              >
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-xs font-bold uppercase tracking-widest text-white">
                    Active Strategist
                  </span>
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
