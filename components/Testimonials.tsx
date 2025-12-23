
import React from 'react';
import SectionHeading from './SectionHeading';
import { Testimonial } from '../types';

const Testimonials: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      id: '1',
      name: 'Sarah Chen',
      role: 'CEO',
      company: 'Nexus Tech',
      content: "Alex's strategy transformed how we communicate our value. Our conversion rates jumped 40% in just three months. A true professional who understands both the art and science of marketing.",
      avatar: 'https://picsum.photos/seed/sarah/100/100'
    },
    {
      id: '2',
      name: 'James Wilson',
      role: 'Marketing Director',
      company: 'Velocity Global',
      content: "The best content writer we've ever worked with. The depth of research and the quality of prose is exceptional. Alex doesn't just write; they build authority with every word.",
      avatar: 'https://picsum.photos/seed/james/100/100'
    },
    {
      id: '3',
      name: 'Elena Rodriguez',
      role: 'Founder',
      company: 'Quark AI',
      content: "We needed a complete brand messaging overhaul for our Series B launch. Alex delivered a framework that resonated perfectly with our investors and customers alike.",
      avatar: 'https://picsum.photos/seed/elena/100/100'
    }
  ];

  return (
    <div className="container mx-auto px-6">
      <SectionHeading 
        badge="Testimonials" 
        title="What People Say About My Work."
        centered
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((t, index) => (
          <div 
            key={t.id} 
            className="glass-card p-10 rounded-2xl flex flex-col"
            data-aos="fade-up"
            data-aos-delay={index * 100}
          >
            <div className="flex items-center space-x-4 mb-8">
              <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full grayscale" />
              <div>
                <h4 className="font-bold">{t.name}</h4>
                <p className="text-xs text-zinc-500 uppercase tracking-widest">{t.role} @ {t.company}</p>
              </div>
            </div>
            <p className="text-zinc-400 italic font-light leading-relaxed mb-8">
              "{t.content}"
            </p>
            <div className="mt-auto flex text-brand-accent">
              {[...Array(5)].map((_, i) => (
                <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
