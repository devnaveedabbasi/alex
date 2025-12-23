
import React from 'react';
import SectionHeading from './SectionHeading';
import { Skill } from '../types';

const Skills: React.FC = () => {
  const skills: Skill[] = [
    { name: 'Growth Marketing', level: 95 },
    { name: 'Copywriting', level: 98 },
    { name: 'SEO Strategy', level: 90 },
    { name: 'Market Analysis', level: 85 },
    { name: 'Content Distribution', level: 92 },
    { name: 'Brand Identity', level: 88 },
  ];

  return (
    <div className="container mx-auto px-6">
      <div className="flex flex-col lg:flex-row gap-16">
        <div className="w-full lg:w-1/3">
          <SectionHeading 
            badge="Expertise" 
            title="A Diverse Set of Technical Skills."
            subtitle="I specialize in the intersection of creative storytelling and analytical performance."
          />
        </div>

        <div className="w-full lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
          {skills.map((skill, index) => (
            <div key={skill.name} data-aos="fade-up" data-aos-delay={index * 50}>
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-medium">{skill.name}</span>
                <span className="text-sm text-brand-muted">{skill.level}%</span>
              </div>
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-brand-accent rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8">
        {[
          { value: '150+', label: 'Projects Completed' },
          { value: '10M+', label: 'Organic Impressions' },
          { value: '500%', label: 'Avg Client ROI' },
          { value: '12+', label: 'Industry Awards' },
        ].map((stat, idx) => (
          <div key={idx} className="text-center p-8 glass-card rounded-2xl" data-aos="zoom-in" data-aos-delay={idx * 100}>
            <div className="text-4xl font-display font-bold text-gradient mb-2">{stat.value}</div>
            <div className="text-sm uppercase tracking-widest text-zinc-400">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
