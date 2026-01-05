
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <span className="uppercase tracking-[0.3em] text-stone-400 text-sm font-semibold mb-4 block">Book Your Session</span>
            <h2 className="text-4xl md:text-5xl font-serif text-stone-900 mb-8">Start the Journey</h2>
            
            <p className="text-stone-600 text-lg mb-12">
              Ready to capture something authentic? Reach out to schedule your consultation or book a package directly.
            </p>

            <div className="space-y-8">
              <div className="flex gap-6 items-center">
                <div className="w-12 h-12 bg-stone-100 flex items-center justify-center rounded-full text-stone-900">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-stone-400 font-bold mb-1">Call Us</p>
                  <a href="tel:6127152283" className="text-xl font-medium text-stone-900 hover:text-stone-600 transition-colors">612-715-2283</a>
                </div>
              </div>

              <div className="flex gap-6 items-center">
                <div className="w-12 h-12 bg-stone-100 flex items-center justify-center rounded-full text-stone-900">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-stone-400 font-bold mb-1">Follow the Journey</p>
                  <a href="https://www.instagram.com/gojo_pictures/" target="_blank" rel="noopener noreferrer" className="text-xl font-medium text-stone-900 hover:text-stone-600 transition-colors">@gojo_pictures</a>
                </div>
              </div>
            </div>

            <div className="mt-16 p-8 bg-stone-50 rounded-sm border border-stone-100">
              <h4 className="font-serif text-xl mb-4 text-stone-900">Search Keywords & SEO</h4>
              <div className="flex flex-wrap gap-2 mb-6">
                {['Artistic Photography', 'Authentic Portraiture', 'Professional Photographer', 'Event Storytelling', 'High-End Visuals'].map(tag => (
                  <span key={tag} className="px-3 py-1 bg-white text-stone-500 text-[10px] uppercase tracking-wider rounded-sm border border-stone-200">{tag}</span>
                ))}
              </div>
              <p className="text-stone-500 text-sm leading-relaxed">
                <span className="font-bold text-stone-700">Meta Description:</span> Gojo Pictures offers professional, artistic photography specializing in authentic portraits and events. Capture your life’s most meaningful moments with timeless, high-resolution imagery.
              </p>
            </div>
          </div>

          <div className="bg-stone-50 p-10 rounded-sm shadow-inner border border-stone-200/50">
            <h3 className="text-2xl font-serif text-stone-900 mb-6">Booking Inquiry</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-stone-400 font-bold mb-2">Full Name</label>
                  <input type="text" className="w-full bg-white border border-stone-200 px-4 py-3 text-stone-900 focus:outline-none focus:border-stone-900 transition-colors rounded-sm" placeholder="Jane Doe" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-stone-400 font-bold mb-2">Email Address</label>
                  <input type="email" className="w-full bg-white border border-stone-200 px-4 py-3 text-stone-900 focus:outline-none focus:border-stone-900 transition-colors rounded-sm" placeholder="jane@example.com" />
                </div>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-stone-400 font-bold mb-2">Select Package</label>
                <select className="w-full bg-white border border-stone-200 px-4 py-3 text-stone-900 focus:outline-none focus:border-stone-900 transition-colors appearance-none rounded-sm">
                  <option>The Essential ($400)</option>
                  <option>The ClassicStyle ($600)</option>
                  <option>The Heirloom ($1000)</option>
                  <option>Inquire for Custom Work</option>
                </select>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-stone-400 font-bold mb-2">Your Vision</label>
                <textarea rows={4} className="w-full bg-white border border-stone-200 px-4 py-3 text-stone-900 focus:outline-none focus:border-stone-900 transition-colors rounded-sm" placeholder="Tell us about the moments you want to capture..."></textarea>
              </div>
              <button className="w-full py-4 bg-stone-900 text-white uppercase tracking-[0.2em] text-xs font-bold rounded-sm hover:bg-stone-800 transition-all shadow-lg active:scale-[0.98]">
                Submit Inquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
