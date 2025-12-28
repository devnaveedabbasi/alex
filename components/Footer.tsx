import React from "react";
import { Linkedin, Twitter, Dribbble, Facebook,  } from "lucide-react";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  // Smooth scroll function
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const footerLinks = [
    { name: "About", to: "about" },
    { name: "Services", to: "services" },
    { name: "Expertise", to: "expertise" },
    { name: "Testimonials", to: "testimonials" },
    { name: "Contact", to: "contact" },
  ];

  const services = [
    "Content Strategy",
    "Growth Marketing",
    "Brand Messaging",
    "Social Media",
    "Email Marketing",
    "Analytics & Insights",
  ];

  const socialLinks = [
    { name: "LinkedIn", icon: <Linkedin size={20} />, url: "#" },
    { name: "Twitter", icon: <Twitter size={20} />, url: "#" },
    { name: "Dribbble", icon: <Dribbble size={20} />, url: "#" },
    { name: "Medium", icon: <Facebook size={20} />, url: "#" },
  ];

  const handleEmailClick = () => {
    window.location.href = "mailto:hello@alexmarketing.com";
  };

  const handlePhoneClick = () => {
    window.location.href = "tel:+1234567890";
  };

  return (
    <footer className="bg-zinc-950 text-zinc-300 pt-16 pb-8 border-t border-white/5">
      <div className="container mx-auto px-6">
        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 mb-12 sm:mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <h2 className="text-2xl font-black text-white mb-2">
              Alex
              <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
                .Marketing
              </span>
            </h2>
            <p className="text-zinc-400 mb-6">
              Transforming businesses through strategic marketing and compelling content. Let's build your brand together.
            </p>
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  className="w-10 h-10 rounded-lg bg-zinc-900/50 border border-white/5 flex items-center justify-center text-white hover:text-purple-400 transition-colors"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-lg font-bold text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.to)}
                    className="text-zinc-400 hover:text-purple-400 transition-colors text-sm text-left w-full"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h4 className="text-lg font-bold text-white mb-6">Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-zinc-400 hover:text-purple-400 transition-colors text-sm">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h4 className="text-lg font-bold text-white mb-6">Get in Touch</h4>
            <div className="space-y-4">
              <button
                onClick={handleEmailClick}
                className="flex items-center gap-3 w-full text-left hover:text-purple-400 transition-colors"
              >
                <span className="w-10 h-10 rounded-lg bg-purple-600/10 border border-purple-500/20 flex items-center justify-center">
                  📧
                </span>
                <div>
                  <p className="text-sm text-zinc-400">Email</p>
                  <p className="text-white font-medium">hello@alexmarketing.com</p>
                </div>
              </button>

              <button
                onClick={handlePhoneClick}
                className="flex items-center gap-3 w-full text-left hover:text-pink-400 transition-colors"
              >
                <span className="w-10 h-10 rounded-lg bg-pink-600/10 border border-pink-500/20 flex items-center justify-center">
                  📞
                </span>
                <div>
                  <p className="text-sm text-zinc-400">Phone</p>
                  <p className="text-white font-medium">+1 (234) 567-890</p>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-8" />

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-zinc-500 text-sm">
          <p>© {currentYear} Alex Marketing. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <button className="hover:text-white transition-colors">Privacy Policy</button>
            <button className="hover:text-white transition-colors">Terms of Service</button>
            <button className="hover:text-white transition-colors">Cookies</button>
          </div>
          <p>Crafted with <span className="text-red-500">♥</span> by Alex</p>
        </div>

        {/* Back to Top */}
        <div className="flex justify-center mt-8">
          <button
            onClick={() => scrollToSection("hero")}
            className="text-zinc-400 hover:text-purple-400 transition-colors flex items-center gap-2"
          >
            <span>Back to top</span> ↑
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
