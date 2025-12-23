import React from "react";
import SectionHeading from "./SectionHeading";

const About: React.FC = () => {
  return (
    <div className="container mx-auto px-6">
      <div className="flex flex-col lg:flex-row items-center gap-20">
        <div className="w-full lg:w-1/2" data-aos="fade-right">
          <div className="relative">
            {/* Artistic Frame */}
            <div className="absolute -top-6 -left-6 w-full h-full border border-brand-accent/20 rounded-2xl pointer-events-none" />
            <div className="absolute -bottom-6 -right-6 w-full h-full border border-white/5 rounded-2xl pointer-events-none" />

            <div className="relative rounded-2xl overflow-hidden glass-card p-2">
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800&h=1000"
                alt="Alex Sezun"
                className="rounded-xl grayscale hover:grayscale-0 transition-all duration-1000 w-full object-cover aspect-[4/5] scale-105 hover:scale-100"
              />
            </div>

            <div className="absolute top-12 -left-10 glass-card p-6 rounded-2xl hidden lg:block animate-bounce-slow">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm font-bold uppercase tracking-widest">
                  ROI Focused
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-1/2">
          <SectionHeading
            badge="The Vision"
            title="Strategy that Outperforms, Narrative that Connects."
          />
          <div
            className="space-y-8 text-xl text-zinc-400 font-light leading-relaxed"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <p>
              I'm <span className="text-white font-medium">Alex Sezun</span>. In
              a world of fleeting attention, I build marketing engines that
              generate lasting authority. I don't just "create content"—I
              architect influence.
            </p>
            <p>
              With over 8 years in the trenches of growth marketing, I've seen
              tactics come and go. What remains is the power of a{" "}
              <span className="text-brand-accent">defined brand voice</span>{" "}
              coupled with rigorous data optimization.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-10">
              <div className="group">
                <div className="text-brand-accent text-3xl font-display font-bold mb-3">
                  01.
                </div>
                <h4 className="text-white font-bold text-lg mb-2 group-hover:translate-x-2 transition-transform">
                  Market Analysis
                </h4>
                <p className="text-base text-zinc-500">
                  Deep-dive research into competitor gaps and untapped audience
                  desires.
                </p>
              </div>
              <div className="group">
                <div className="text-brand-accent text-3xl font-display font-bold mb-3">
                  02.
                </div>
                <h4 className="text-white font-bold text-lg mb-2 group-hover:translate-x-2 transition-transform">
                  Execution
                </h4>
                <p className="text-base text-zinc-500">
                  Rapid deployment of content frameworks that scale predictably.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
