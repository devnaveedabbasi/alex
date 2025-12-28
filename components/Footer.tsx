import React from "react";
import { Linkedin, Twitter, Dribbble, Medium } from "lucide-react";

const Footer: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);
  
    useEffect(() => {
      const handleScroll = () => setIsScrolled(window.scrollY > 40);
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    }, []);
  
  return (
    <footer className="bg-zinc-900 text-zinc-300 pt-16 pb-8 border-t border-zinc-700">
      <div className="container mx-auto px-6">
        {/* Top Section */}
        <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-0">
          {/* Logo & Description */}
          <div className="lg:w-1/4 text-center lg:text-left">
            <h2 className="text-2xl font-black text-white mb-2">
              ALEX
              <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
                .RIVIERA
              </span>
            </h2>
            <p className="text-zinc-400 mt-2">
              Helping brands grow through content, strategy, and marketing that delivers measurable results.
            </p>

            {/* Social Icons */}
            <div className="flex justify-center lg:justify-start space-x-4 mt-6">
              <a href="#" className="text-zinc-400 hover:text-white transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-zinc-400 hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-zinc-400 hover:text-white transition-colors">
                <Dribbble size={20} />
              </a>
              <a href="#" className="text-zinc-400 hover:text-white transition-colors">
                <Medium size={20} />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:w-3/4 flex flex-col sm:flex-row justify-between gap-12 text-center sm:text-left">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider mb-4 text-zinc-400">
                Company
              </h3>
              <ul className="space-y-2">
                <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
                <li><a href="#blog" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider mb-4 text-zinc-400">
                Resources
              </h3>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Guides</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQs</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider mb-4 text-zinc-400">
                Legal
              </h3>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 border-t border-zinc-700 pt-6 text-center text-zinc-500 text-xs sm:text-sm">
          © {new Date().getFullYear()} Alex Riviera. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
