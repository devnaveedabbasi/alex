import React, { useState, useEffect } from "react";

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  /* ---------- SCROLL EFFECT ---------- */
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* ---------- BODY SCROLL LOCK ---------- */
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "auto";
  }, [isMenuOpen]);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Expertise", href: "#expertise" },
    { name: "Work", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300
        ${isScrolled ? "py-3" : "py-5 md:py-7"}`}
    >
      <div className="max-w-[95%] mx-auto ">
        <div
          className={`flex items-center justify-between rounded-full border transition-all duration-300
            px-5 sm:px-8 py-3
            ${
              isScrolled
                ? "bg-brand-black/70 backdrop-blur-xl border-white/10 shadow-xl"
                : "bg-transparent border-transparent"
            }`}
        >
          {/* LOGO */}
          <a
            href="#home"
            className="text-lg sm:text-xl font-display font-black tracking-tighter"
          >
            ALEX<span className="text-brand-accent">.</span>Sezun
          </a>

          {/* DESKTOP NAV */}
          <nav className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-white transition"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              className="px-6 py-2.5 bg-brand-accent hover:bg-white hover:text-black
              text-white text-xs font-bold uppercase tracking-widest rounded-full transition"
            >
              Contact
            </a>
          </nav>

          {/* MOBILE TOGGLE */}
          <button
            aria-label="Toggle Menu"
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span
                className={`h-0.5 bg-white transition-all duration-300 ${
                  isMenuOpen ? "rotate-45 translate-y-2" : ""
                }`}
              />
              <span
                className={`h-0.5 bg-white transition-all duration-300 ${
                  isMenuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`h-0.5 bg-white transition-all duration-300 ${
                  isMenuOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* ---------- MOBILE MENU ---------- */}
      <div
        className={`md:hidden fixed inset-0 z-[90] bg-brand-black/95 backdrop-blur-2xl
        flex flex-col items-center justify-center space-y-8 transition-all duration-300
        ${isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
      >
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="text-3xl font-display font-bold text-white"
            onClick={() => setIsMenuOpen(false)}
          >
            {link.name}
          </a>
        ))}

        <a
          href="#contact"
          className="mt-6 px-12 py-4 bg-brand-accent text-white font-bold rounded-full text-lg"
          onClick={() => setIsMenuOpen(false)}
        >
          Work With Me
        </a>

        <button
          className="absolute top-8 right-8 text-zinc-400 text-xs uppercase tracking-widest font-bold"
          onClick={() => setIsMenuOpen(false)}
        >
          Close
        </button>
      </div>
    </header>
  );
};

export default Header;
