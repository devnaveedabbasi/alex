import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0">
          <div>
            <a
              href="#home"
              className="text-xl font-display font-bold tracking-tight"
            >
              ALEX<span className="text-brand-accent">.</span>RIVIERA
            </a>
            <p className="mt-2 text-sm text-zinc-500">
              Helping brands grow through content and strategy.
            </p>
          </div>

          <div className="flex items-center space-x-8">
            <a
              href="#"
              className="text-zinc-400 hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="#"
              className="text-zinc-400 hover:text-white transition-colors"
            >
              Twitter (X)
            </a>
            <a
              href="#"
              className="text-zinc-400 hover:text-white transition-colors"
            >
              Dribbble
            </a>
            <a
              href="#"
              className="text-zinc-400 hover:text-white transition-colors"
            >
              Medium
            </a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-zinc-600 uppercase tracking-widest font-semibold">
          <p>© {new Date().getFullYear()} Alex Sezun. All Rights Reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-zinc-400">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-zinc-400">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
