
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 px-6 bg-stone-50 overflow-hidden">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 items-center gap-16">
        <div className="relative">
          <div className="aspect-[4/5] overflow-hidden rounded-sm shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?auto=format&fit=crop&q=80&w=1000" 
              alt="Artistic photography moment" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-stone-200 -z-10 rounded-sm"></div>
        </div>

        <div>
          <span className="uppercase tracking-[0.3em] text-stone-400 text-sm font-semibold mb-4 block">About Gojo Pictures</span>
          <h2 className="text-4xl md:text-5xl font-serif text-stone-900 mb-8 leading-tight">
            Capturing Authentic Moments
          </h2>
          <div className="space-y-6 text-stone-600 text-lg leading-relaxed">
            <p>
              Gojo Pictures is an artistic photography studio dedicated to documenting the genuine and unscripted. We believe in the power of authenticity—finding beauty in the quiet glances, the loud laughter, and everything in between.
            </p>
            <p>
              Our approach blends professional precision with a welcoming, artistic atmosphere. We don't just deliver images; we create visual legacies that feel as real as the day they were captured.
            </p>
            <p className="font-serif italic text-stone-800 border-l-4 border-stone-200 pl-6 text-xl">
              "We focus on the stories that deserve to be told exactly as they unfold."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
