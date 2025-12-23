
import React from 'react';
import SectionHeading from './SectionHeading';
import { Service } from '../types';

const Services: React.FC = () => {
  const services: Service[] = [
    {
      id: '1',
      title: 'Content Writing',
      description: 'Expertly crafted long-form articles, whitepapers, and thought leadership pieces that establish authority.',
      outcome: '50%+ increase in organic search traffic.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      )
    },
    {
      id: '2',
      title: 'Marketing Strategy',
      description: 'Full-funnel marketing blueprints designed to scale your brand efficiently across digital platforms.',
      outcome: 'Optimized CAC and sustainable scaling.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      )
    },
    {
      id: '3',
      title: 'Brand Messaging',
      description: 'Defining your unique voice, mission, and core value propositions to differentiate in a crowded market.',
      outcome: 'Cohesive brand identity and better recall.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
        </svg>
      )
    },
    {
      id: '4',
      title: 'Social Media Content',
      description: 'Engaging storytelling for LinkedIn, X, and Instagram that builds community and drives conversations.',
      outcome: '3x higher engagement rates vs benchmarks.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    },
    {
      id: '5',
      title: 'Growth & Engagement',
      description: 'Data-driven growth hacks and community management strategies to keep your audience hooked.',
      outcome: 'Consistent month-over-month growth.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      )
    },
    {
      id: '6',
      title: 'Email Marketing',
      description: 'Psychological-led email funnels that turn passive subscribers into loyal customers.',
      outcome: '25% improvement in conversion rates.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
    }
  ];

  return (
    <div className="container mx-auto px-6">
      <SectionHeading 
        badge="Services" 
        title="Solutions Tailored for Growth."
        subtitle="Comprehensive marketing and content services designed to move the needle on your most important KPIs."
        centered
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div 
            key={service.id} 
            className="glass-card p-10 rounded-2xl group hover:border-brand-accent/30 transition-all duration-500"
            data-aos="fade-up"
            data-aos-delay={index * 100}
          >
            <div className="mb-6 p-4 inline-block bg-white/5 rounded-xl group-hover:scale-110 transition-transform duration-500">
              {service.icon}
            </div>
            <h3 className="text-2xl font-display font-bold mb-4 group-hover:text-brand-accent transition-colors">
              {service.title}
            </h3>
            <p className="text-zinc-400 font-light mb-8 leading-relaxed">
              {service.description}
            </p>
            <div className="pt-6 border-t border-white/5">
              <span className="text-xs uppercase tracking-widest text-brand-accent font-bold block mb-2">Outcome</span>
              <p className="text-sm font-medium text-white">{service.outcome}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
