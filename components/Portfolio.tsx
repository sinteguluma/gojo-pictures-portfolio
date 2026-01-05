
import React, { useState } from 'react';

const CATEGORIES = ['All', 'Portrait', 'Event', 'Commercial', 'Wedding'];

const ITEMS = [
  { id: 1, category: 'Portrait', url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800' },
  { id: 2, category: 'Event', url: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800' },
  { id: 3, category: 'Commercial', url: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800' },
  { id: 4, category: 'Portrait', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800' },
  { id: 5, category: 'Wedding', url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800' },
  { id: 6, category: 'Event', url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=800' },
];

const Portfolio: React.FC = () => {
  const [activeTab, setActiveTab] = useState('All');

  const filteredItems = activeTab === 'All' 
    ? ITEMS 
    : ITEMS.filter(item => item.category === activeTab);

  return (
    <section id="portfolio" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <span className="uppercase tracking-[0.3em] text-stone-400 text-sm font-semibold mb-4 block">Our Work</span>
            <h2 className="text-4xl md:text-5xl font-serif text-stone-900">Portfolio Preview</h2>
          </div>
          
          <div className="flex flex-wrap gap-4 md:gap-8 text-sm font-medium uppercase tracking-widest text-stone-500">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`transition-colors pb-1 border-b-2 ${
                  activeTab === cat ? 'text-stone-900 border-stone-900' : 'border-transparent hover:text-stone-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map(item => (
            <div key={item.id} className="group relative overflow-hidden aspect-square bg-stone-100 rounded-sm">
              <img 
                src={item.url} 
                alt={item.category} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-stone-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-center translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white uppercase tracking-widest text-xs mb-2">{item.category}</p>
                  <p className="text-white font-serif text-xl">View Series</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a 
            href="https://gojopictures.myportfolio.com" 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-12 py-4 bg-stone-900 text-white rounded-sm hover:bg-stone-800 transition-all uppercase tracking-[0.2em] text-xs font-bold shadow-lg"
          >
            Visit Full Portfolio Gallery
          </a>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
