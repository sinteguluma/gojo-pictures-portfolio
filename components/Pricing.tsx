
import React from 'react';
import { PricingTier } from '../types';

const TIERS: PricingTier[] = [
  {
    name: 'The Essential',
    price: '$400',
    features: [
      '2 Hour On-Location Session',
      '50 Professionally Edited High-Res Photos',
      'Online Private Gallery Access',
      'High-Resolution Digital Delivery'
    ]
  },
  {
    name: 'The ClassicStyle',
    price: '$600',
    features: [
      'Pre-Session Consultation',
      '3 Hours On-Location Session',
      '100 Professionally Edited High-Res Photos',
      'Full Printing Rights',
      'Style & Concept Planning'
    ],
    recommended: true
  },
  {
    name: 'The Heirloom',
    price: '$1000',
    features: [
      'Creative Consultation',
      'Full Day Coverage (Up to 8 Hours)',
      'Unlimited Professionally Edited Photos',
      'Priority 48-Hour Turnaround',
      'Premium Artistic Retouching'
    ]
  }
];

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 px-6 bg-stone-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="uppercase tracking-[0.3em] text-stone-400 text-sm font-semibold mb-4 block">Pricing & Packages</span>
          <h2 className="text-4xl md:text-5xl font-serif text-stone-900">Invest in Memories</h2>
          <p className="text-stone-500 mt-6 max-w-xl mx-auto italic">
            Artistic portrait and event photography tailored to your unique story.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {TIERS.map((tier) => (
            <div 
              key={tier.name}
              className={`relative bg-white p-10 rounded-sm shadow-sm transition-all duration-500 hover:shadow-2xl border-t-4 flex flex-col ${
                tier.recommended ? 'border-stone-900 md:-translate-y-4 z-10' : 'border-stone-200'
              }`}
            >
              {tier.recommended && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-stone-900 text-white px-4 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full">
                  Recommended
                </div>
              )}
              
              <h3 className="text-2xl font-serif text-stone-900 mb-2">{tier.name}</h3>
              <div className="text-4xl font-light text-stone-900 mb-8">{tier.price}</div>
              
              <ul className="space-y-4 mb-10 flex-grow">
                {tier.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-3 text-stone-600 text-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-stone-400 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <a 
                href="#contact"
                className={`w-full py-4 text-center uppercase tracking-[0.2em] text-xs font-bold rounded-sm transition-all ${
                  tier.recommended 
                    ? 'bg-stone-900 text-white hover:bg-stone-800' 
                    : 'bg-stone-100 text-stone-900 hover:bg-stone-200'
                }`}
              >
                Inquire Now
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
