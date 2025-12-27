import React, { useState } from 'react';

interface Service {
  id: string;
  title: string;
  description: string;
  outcome: string;
  features: string[];
  icon: React.ReactNode;
}

const Services: React.FC = () => {
  const [activeService, setActiveService] = useState<string | null>(null);

  const services: Service[] = [
    {
      id: '1',
      title: 'Content Strategy',
      description: 'Expertly crafted long-form content, whitepapers, and thought leadership that establishes your brand as an industry authority.',
      outcome: '50%+ increase in organic traffic',
      features: ['SEO-optimized articles', 'Thought leadership', 'Case studies', 'Whitepapers'],
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      )
    },
    {
      id: '2',
      title: 'Growth Marketing',
      description: 'Full-funnel marketing blueprints designed to scale your brand efficiently across all digital platforms and channels.',
      outcome: 'Optimized CAC & sustainable scaling',
      features: ['Funnel optimization', 'A/B testing', 'Analytics setup', 'Growth hacking'],
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      )
    },
    {
      id: '3',
      title: 'Brand Messaging',
      description: 'Define your unique voice, mission, and core value propositions to differentiate your brand in a crowded market.',
      outcome: 'Cohesive identity & better recall',
      features: ['Brand positioning', 'Voice guidelines', 'Messaging framework', 'Value props'],
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
        </svg>
      )
    },
    {
      id: '4',
      title: 'Social Media',
      description: 'Engaging storytelling for LinkedIn, Twitter, and Instagram that builds vibrant communities and drives conversations.',
      outcome: '3x higher engagement rates',
      features: ['Content calendar', 'Community mgmt', 'Viral campaigns', 'Influencer outreach'],
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    },
    {
      id: '5',
      title: 'Email Marketing',
      description: 'Psychological-led email funnels and sequences that turn passive subscribers into loyal, paying customers.',
      outcome: '25% conversion improvement',
      features: ['Drip campaigns', 'Segmentation', 'Automation', 'A/B testing'],
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      id: '6',
      title: 'Analytics & Insights',
      description: 'Data-driven insights and performance tracking to optimize campaigns and maximize ROI across all channels.',
      outcome: 'Data-backed decision making',
      features: ['Dashboard setup', 'KPI tracking', 'Reports', 'Optimization'],
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      )
    }
  ];

  return (
    <section id="services" className="relative py-10 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:64px_64px]" />
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-pink-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-16 sm:mb-20">
          <span className="inline-block px-4 py-2 bg-purple-600/10 border border-purple-500/20 rounded-full text-sm font-bold uppercase tracking-wider text-purple-400 mb-6">
            Services
          </span>
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6 leading-[1.1]">
            Solutions Tailored for{" "}
            <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
              Growth
            </span>
          </h2>
          
          <p className="text-lg sm:text-xl text-zinc-400 leading-relaxed">
            Comprehensive marketing and content services designed to move the needle on your most important KPIs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={service.id}
              onMouseEnter={() => setActiveService(service.id)}
              onMouseLeave={() => setActiveService(null)}
              className="group relative bg-gradient-to-br from-zinc-900/80 to-zinc-900/40 backdrop-blur-xl border border-white/5 rounded-3xl p-8 hover:border-purple-500/30 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/10 cursor-pointer"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/0 to-pink-600/0 group-hover:from-purple-600/5 group-hover:to-pink-600/5 rounded-3xl transition-all duration-500" />

              <div className="relative">
                {/* Icon */}
                <div className="mb-6 p-4 inline-flex bg-purple-600/10 rounded-2xl text-purple-400 group-hover:bg-purple-600/20 group-hover:scale-110 transition-all duration-500">
                  {service.icon}
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-purple-400 transition-colors duration-300">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-zinc-400 leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Features List */}
                <div className={`space-y-2 mb-6 overflow-hidden transition-all duration-500 ${
                  activeService === service.id ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
                }`}>
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm text-zinc-500">
                      <svg className="w-4 h-4 text-purple-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Outcome Badge */}
                <div className="pt-6 border-t border-white/5">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs uppercase tracking-wider text-purple-400 font-bold block mb-1">
                        Expected Outcome
                      </span>
                      <p className="text-sm font-semibold text-white">
                        {service.outcome}
                      </p>
                    </div>
                    <svg
                      className={`w-6 h-6 text-purple-400 transition-all duration-300 ${
                        activeService === service.id ? 'translate-x-0 opacity-100' : 'translate-x-2 opacity-0'
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 sm:mt-20 text-center">
          <p className="text-zinc-400 mb-6 text-lg">
            Need a custom solution tailored to your specific needs?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold rounded-2xl transition-all duration-300 shadow-lg shadow-purple-600/30 hover:shadow-xl hover:shadow-purple-600/50 hover:scale-105"
          >
            <span>Discuss Your Project</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};


export default Services;