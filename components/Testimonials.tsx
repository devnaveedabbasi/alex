import React, { useState } from 'react';

interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
  rating: number;
  metric?: string;
}

const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials: Testimonial[] = [
    {
      id: '1',
      name: 'Sarah Chen',
      role: 'CEO',
      company: 'Nexus Tech',
      content: "Alex's strategy transformed how we communicate our value. Our conversion rates jumped 40% in just three months. A true professional who understands both the art and science of marketing.",
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
      rating: 5,
      metric: '40% ↑ Conversions'
    },
    {
      id: '2',
      name: 'James Wilson',
      role: 'Marketing Director',
      company: 'Velocity Global',
      content: "The best content writer we've ever worked with. The depth of research and the quality of prose is exceptional. Alex doesn't just write; they build authority with every word.",
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
      rating: 5,
      metric: '300% ↑ Engagement'
    },
    {
      id: '3',
      name: 'Elena Rodriguez',
      role: 'Founder',
      company: 'Quark AI',
      content: "We needed a complete brand messaging overhaul for our Series B launch. Alex delivered a framework that resonated perfectly with our investors and customers alike.",
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
      rating: 5,
      metric: 'Series B Success'
    },
    {
      id: '4',
      name: 'Michael Park',
      role: 'VP of Growth',
      company: 'Lumina Labs',
      content: "Working with Alex was a game-changer for our content strategy. The ROI was visible within weeks, and our brand voice finally felt authentic and powerful.",
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
      rating: 5,
      metric: '250% ↑ ROI'
    },
    {
      id: '5',
      name: 'Sophia Martinez',
      role: 'CMO',
      company: 'Orbit Ventures',
      content: "Alex's ability to understand our target audience and craft messages that resonate is unmatched. Our email open rates doubled and sales followed suit.",
      avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop',
      rating: 5,
      metric: '2x Email Opens'
    },
    {
      id: '6',
      name: 'David Kim',
      role: 'Product Lead',
      company: 'Vertex Software',
      content: "From positioning to execution, Alex brought clarity to our messaging chaos. The content quality and strategic thinking exceeded all expectations.",
      avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=400&h=400&fit=crop',
      rating: 5,
      metric: '5x Lead Quality'
    }
  ];

  return (
    <section id="testimonials" className="relative py-20 sm:py-28 lg:py-36 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:64px_64px]" />
      <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/3 w-[600px] h-[600px] bg-pink-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-16 sm:mb-20">
          <span className="inline-block px-4 py-2 bg-purple-600/10 border border-purple-500/20 rounded-full text-sm font-bold uppercase tracking-wider text-purple-400 mb-6">
            Client Success Stories
          </span>
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6 leading-[1.1]">
            What People Say About{" "}
            <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
              My Work
            </span>
          </h2>
          
          <p className="text-lg sm:text-xl text-zinc-400 leading-relaxed">
            Real results from real clients who trusted me to transform their marketing strategy.
          </p>
        </div>

        {/* Featured Testimonial (Large) */}
        <div className="max-w-5xl mx-auto mb-16">
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600/20 via-pink-600/20 to-purple-600/20 rounded-3xl blur-xl" />
            
            <div className="relative bg-gradient-to-br from-zinc-900/90 to-zinc-900/70 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 sm:p-12 shadow-2xl">
              {/* Quote Icon */}
              <div className="absolute top-8 left-8 text-purple-500/20 text-6xl font-serif">"</div>
              
              <div className="relative">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-8">
                  <img
                    src={testimonials[activeIndex].avatar}
                    alt={testimonials[activeIndex].name}
                    className="w-20 h-20 rounded-2xl object-cover ring-4 ring-purple-500/20"
                  />
                  
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {testimonials[activeIndex].name}
                    </h3>
                    <p className="text-sm text-zinc-400 uppercase tracking-wider font-bold mb-3">
                      {testimonials[activeIndex].role} @ {testimonials[activeIndex].company}
                    </p>
                    <div className="flex gap-1">
                      {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                        <svg key={i} className="w-5 h-5 text-yellow-500 fill-current" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>

                  {testimonials[activeIndex].metric && (
                    <div className="px-6 py-3 bg-purple-600/10 border border-purple-500/20 rounded-xl">
                      <div className="text-2xl font-black bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                        {testimonials[activeIndex].metric}
                      </div>
                    </div>
                  )}
                </div>

                <p className="text-xl text-zinc-300 leading-relaxed italic mb-8">
                  "{testimonials[activeIndex].content}"
                </p>

                {/* Navigation Dots */}
                <div className="flex justify-center gap-2">
                  {testimonials.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveIndex(idx)}
                      className={`transition-all duration-300 rounded-full ${
                        idx === activeIndex
                          ? 'w-8 h-2 bg-gradient-to-r from-purple-500 to-pink-500'
                          : 'w-2 h-2 bg-zinc-700 hover:bg-zinc-600'
                      }`}
                      aria-label={`View testimonial ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Grid of Other Testimonials */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {testimonials.filter((_, idx) => idx !== activeIndex).slice(0, 6).map((testimonial, index) => (
            <div
              key={testimonial.id}
              onClick={() => setActiveIndex(testimonials.findIndex(t => t.id === testimonial.id))}
              className="group relative bg-gradient-to-br from-zinc-900/80 to-zinc-900/40 backdrop-blur-xl border border-white/5 rounded-2xl p-6 hover:border-purple-500/30 transition-all duration-500 hover:shadow-xl hover:shadow-purple-500/10 cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/0 to-pink-600/0 group-hover:from-purple-600/5 group-hover:to-pink-600/5 rounded-2xl transition-all duration-500" />
              
              <div className="relative">
                <div className="flex items-center gap-3 mb-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-xl object-cover ring-2 ring-white/10 group-hover:ring-purple-500/30 transition-all"
                  />
                  <div className="flex-1">
                    <h4 className="font-bold text-white text-sm">{testimonial.name}</h4>
                    <p className="text-xs text-zinc-500 uppercase tracking-wider">
                      {testimonial.role}
                    </p>
                  </div>
                  {testimonial.metric && (
                    <div className="text-xs font-bold text-purple-400 bg-purple-600/10 px-2 py-1 rounded-lg">
                      {testimonial.metric.split(' ')[0]}
                    </div>
                  )}
                </div>

                <p className="text-sm text-zinc-400 leading-relaxed line-clamp-4 mb-4">
                  "{testimonial.content}"
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <svg key={i} className="w-4 h-4 text-yellow-500 fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <svg
                    className="w-5 h-5 text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="mt-20 text-center">
          <p className="text-sm uppercase tracking-wider text-zinc-500 font-bold mb-8">
            Trusted by Leading Brands
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-12 opacity-40 grayscale">
            {['NEXUS', 'VELOCITY', 'QUARK', 'LUMINA', 'ORBIT', 'VERTEX'].map((brand, idx) => (
              <span key={idx} className="text-xl sm:text-2xl font-black tracking-tight text-white">
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};



export default Testimonials;