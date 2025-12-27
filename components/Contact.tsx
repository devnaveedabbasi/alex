import React, { useState } from "react";

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  });

  const [focused, setFocused] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    console.log("Form submitted:", formData);
    alert("Thank you! Your message has been sent successfully.");
  };

 

  return (
    <section id="contact" className="relative py-10 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:64px_64px]" />
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-pink-600/15 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-20 sm:mb-24">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-600/10 border border-purple-500/20 rounded-full mb-8">
            <span className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" />
            <span className="text-sm font-bold uppercase tracking-wider text-purple-400">
              Let's Work Together
            </span>
          </div>
          
          <h2 className="text-5xl sm:text-6xl lg:text-6xl font-black mb-8 leading-[1.05]">
            Let's Create Something{" "}
            <span className="block mt-2 bg-gradient-to-r from-purple-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
              Extraordinary
            </span>
          </h2>
          
          <p className="text-md sm:text-xl text-zinc-400 max-w-3xl mx-auto leading-relaxed">
            Have a project in mind? I'd love to hear about it. Drop me a message and let's make it happen.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
       

          {/* Contact Form - Bottom */}
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600/20 via-pink-600/20 to-purple-600/20 rounded-3xl blur-xl" />
            
            <div className="relative bg-gradient-to-br from-zinc-900/90 to-zinc-900/70 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 sm:p-10 lg:p-12 shadow-2xl">
              <div className="text-center mb-10">
                <h3 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  Start Your Project
                </h3>
                <p className="text-zinc-400 text-lg">
                  Fill out the form below and I'll get back to you within 24 hours
                </p>
              </div>

              <div className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <label className="block text-sm font-bold text-zinc-300 uppercase tracking-wider">
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onFocus={() => setFocused("name")}
                      onBlur={() => setFocused(null)}
                      placeholder="John Doe"
                      className={`w-full bg-zinc-900/60 border rounded-2xl px-6 py-4 text-white text-lg placeholder-zinc-600 focus:outline-none transition-all duration-300 ${
                        focused === "name"
                          ? "border-purple-500 shadow-lg shadow-purple-500/20 scale-[1.02]"
                          : "border-white/10"
                      }`}
                    />
                  </div>

                  <div className="space-y-3">
                    <label className="block text-sm font-bold text-zinc-300 uppercase tracking-wider">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onFocus={() => setFocused("email")}
                      onBlur={() => setFocused(null)}
                      placeholder="john@company.com"
                      className={`w-full bg-zinc-900/60 border rounded-2xl px-6 py-4 text-white text-lg placeholder-zinc-600 focus:outline-none transition-all duration-300 ${
                        focused === "email"
                          ? "border-purple-500 shadow-lg shadow-purple-500/20 scale-[1.02]"
                          : "border-white/10"
                      }`}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="block text-sm font-bold text-zinc-300 uppercase tracking-wider">
                    Service Needed
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    onFocus={() => setFocused("service")}
                    onBlur={() => setFocused(null)}
                    className={`w-full bg-zinc-900/60 border rounded-2xl px-6 py-4 text-white text-lg focus:outline-none transition-all duration-300 appearance-none cursor-pointer ${
                      focused === "service"
                        ? "border-purple-500 shadow-lg shadow-purple-500/20 scale-[1.02]"
                        : "border-white/10"
                    }`}
                  >
                    <option value="">Select a service</option>
                    <option value="content">Content Strategy</option>
                    <option value="growth">Growth Marketing</option>
                    <option value="brand">Brand Messaging</option>
                    <option value="seo">SEO & Analytics</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="space-y-3">
                  <label className="block text-sm font-bold text-zinc-300 uppercase tracking-wider">
                    Tell Me About Your Project
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => setFocused("message")}
                    onBlur={() => setFocused(null)}
                    rows={6}
                    placeholder="Describe your project, goals, and how I can help..."
                    className={`w-full bg-zinc-900/60 border rounded-2xl px-6 py-4 text-white text-lg placeholder-zinc-600 focus:outline-none transition-all duration-300 resize-none ${
                      focused === "message"
                        ? "border-purple-500 shadow-lg shadow-purple-500/20 scale-[1.02]"
                        : "border-white/10"
                    }`}
                  />
                </div>

                <button
                  onClick={handleSubmit}
                  className="group relative w-full overflow-hidden bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold py-5 px-8 rounded-2xl transition-all duration-300 shadow-2xl shadow-purple-600/30 hover:shadow-purple-600/50 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <span className="relative z-10 flex items-center justify-center gap-3 text-lg">
                    Send Message
                    <svg
                      className="w-6 h-6 transition-transform group-hover:translate-x-2"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                  
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </button>

                <div className="flex items-center justify-center gap-6 pt-6 border-t border-white/5">
                  <a href="mailto:hello@alex.com" className="text-sm text-zinc-400 hover:text-purple-400 transition-colors">
                    hello@alex.com
                  </a>
                  <span className="w-1 h-1 bg-zinc-700 rounded-full" />
                  <a href="tel:+1234567890" className="text-sm text-zinc-400 hover:text-purple-400 transition-colors">
                    +1 (234) 567-890
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

      
      </div>
    </section>
  );
};


export default Contact;