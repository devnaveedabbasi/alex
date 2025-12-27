import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-zinc-900 text-white py-16 border-t border-white/10">
      <div className="container mx-auto px-6">
        {/* Top Section: Logo + Description + Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Logo & Description */}
          <div className="flex flex-col space-y-4">
            <a
              href="#home"
              className="text-2xl sm:text-3xl font-bold tracking-tight hover:text-brand-accent transition-colors"
            >
              <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
                ALEX.RIVIERA
              </span>
            </a>
            <p className="text-zinc-400 text-sm sm:text-base max-w-xs">
              Helping brands grow through content, strategy, and digital performance.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-widest">
              Quick Links
            </h4>
            <ul className="space-y-2 text-zinc-400 text-sm">
              <li>
                <a href="#home" className="hover:text-purple-400 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-purple-400 transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-purple-400 transition-colors">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-purple-400 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-widest">
              Follow Me
            </h4>
            <div className="flex space-x-6">
              {[
                { name: "LinkedIn", href: "#" },
                { name: "X", href: "#" },
                { name: "Dribbble", href: "#" },
                { name: "Medium", href: "#" },
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="text-zinc-400 hover:text-purple-400 transition-colors font-medium"
                >
                  {social.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section: Copyright */}
        <div className="mt-16 border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center text-zinc-500 text-xs sm:text-sm">
          <p>© {new Date().getFullYear()} Alex Sezun. All Rights Reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-purple-400 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-purple-400 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
