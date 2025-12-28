import React, { useState, useEffect } from "react";

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "auto";
  }, [isMenuOpen]);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Expertise", href: "#expertise" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300
        ${isScrolled ? "py-2 md:py-3" : "py-4 md:py-6"}`}
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div
          className={`flex items-center justify-between rounded-full border transition-all duration-300
            px-4 sm:px-6 md:px-8 py-3 md:py-3.5
            ${
              isScrolled
                ? "bg-zinc-950/80 backdrop-blur-xl border-white/10 shadow-2xl"
                : "bg-transparent border-transparent"
            }`}
        >
          <a
            href="#home"
            className="text-base sm:text-lg md:text-xl font-black tracking-tight"
          >
            ALEX<span className="text-purple-500">.</span>Sezun
          </a>

          <nav className="hidden lg:flex items-center space-x-8 xl:space-x-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs font-bold uppercase tracking-wider text-zinc-400 hover:text-white transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              className="px-5 py-2.5 bg-purple-600 hover:bg-white hover:text-black
              text-white text-xs font-bold uppercase tracking-wider rounded-full transition-all duration-200"
            >
              Contact
            </a>
          </nav>

          <button
            aria-label="Toggle Menu"
            className="lg:hidden p-2 -mr-2"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span
                className={`h-0.5 bg-white transition-all duration-300 origin-center ${
                  isMenuOpen ? "rotate-45 translate-y-2" : ""
                }`}
              />
              <span
                className={`h-0.5 bg-white transition-all duration-300 ${
                  isMenuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`h-0.5 bg-white transition-all duration-300 origin-center ${
                  isMenuOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      <div
        className={`lg:hidden fixed inset-0 z-[90] bg-zinc-950/98 backdrop-blur-2xl
        flex flex-col items-center justify-center space-y-6 transition-all duration-300
        ${isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
      >
        {navLinks.map((link, idx) => (
          <a
            key={link.name}
            href={link.href}
            className="text-2xl sm:text-3xl font-bold text-white hover:text-purple-500 transition-colors"
            onClick={() => setIsMenuOpen(false)}
            style={{ animationDelay: `${idx * 50}ms` }}
          >
            {link.name}
          </a>
        ))}

        <a
          href="#contact"
          className="mt-4 px-10 py-3.5 bg-purple-600 text-white font-bold rounded-full text-base hover:bg-purple-500 transition-colors"
          onClick={() => setIsMenuOpen(false)}
        >
          Work With Me
        </a>

        <button
          className="absolute top-6 right-6 text-zinc-400 text-xs uppercase tracking-widest font-bold hover:text-white transition-colors"
          onClick={() => setIsMenuOpen(false)}
        >
          Close
        </button>
      </div>
    </header>
  );
};


export default Header;
