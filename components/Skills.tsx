import React, { useEffect, useRef, useState } from 'react';
import SectionHeading from './SectionHeading';
import { Skill } from '../types';
import CountUp from 'react-countup';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Skills: React.FC = () => {
  const skills: Skill[] = [
    { name: 'Growth Marketing', level: 95 },
    { name: 'Copywriting', level: 98 },
    { name: 'SEO Strategy', level: 90 },
    { name: 'Market Analysis', level: 85 },
    { name: 'Content Distribution', level: 92 },
    { name: 'Brand Identity', level: 88 },
  ];

  const [animateSkills, setAnimateSkills] = useState(false);
  const skillsRef = useRef<HTMLDivElement | null>(null);

  // Initialize AOS
  useEffect(() => {
    AOS.init({ once: true, duration: 1000 });
  }, []);

  // Intersection Observer for skill bars
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setAnimateSkills(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (skillsRef.current) observer.observe(skillsRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div className="container max-w-7xl overflow-x-hidden mx-auto px-6">
      <div className="flex flex-col lg:flex-row gap-16">
        <div className="w-full lg:w-1/3">
          <div className="max-w-4xl mb-16 sm:mb-20">
            <span className="inline-block px-4 py-2 bg-purple-600/10 border border-purple-500/20 rounded-full text-sm font-bold uppercase tracking-wider text-purple-400 mb-6">
              Expertise
            </span>

            <h2 className="text-4xl sm:text-5xl lg:text-5xl font-black mb-6 leading-[1.1]">
              A Diverse Set of{' '}
              <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
                Technical Skills
              </span>
            </h2>

            <p className="text-lg sm:text-xl text-zinc-400 leading-relaxed">
              I specialize in the intersection of creative storytelling and analytical performance to drive measurable results.
            </p>
          </div>
        </div>

        <div
          ref={skillsRef}
          className="w-full lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8"
        >
          {skills.map((skill, index) => (
            <div key={skill.name} data-aos="fade-up" data-aos-delay={index * 50}>
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-medium">{skill.name}</span>
                <span className="text-sm text-brand-muted">
                  {animateSkills ? <CountUp end={skill.level} duration={1.5} /> : 0}%
                </span>
              </div>
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <div
                  className="h-full bg-brand-accent rounded-full transition-all duration-1000 ease-out"
                  style={{ width: animateSkills ? `${skill.level}%` : '0%' }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8">
        {[
          { value: 150, label: 'Projects Completed', suffix: '+' },
          { value: 10000000, label: 'Organic Impressions', suffix: '+' },
          { value: 500, label: 'Avg Client ROI', suffix: '%' },
          { value: 12, label: 'Industry Awards', suffix: '+' },
        ].map((stat, idx) => (
          <div key={idx} className="text-center p-8 glass-card rounded-2xl" data-aos="zoom-in" data-aos-delay={idx * 100}>
            <div className="text-4xl font-display font-bold text-gradient mb-2">
              {animateSkills ? <CountUp end={stat.value} duration={2} separator="," /> : 0}
              {stat.suffix}
            </div>
            <div className="text-sm uppercase tracking-widest text-zinc-400">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
