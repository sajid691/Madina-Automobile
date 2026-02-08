import React from 'react';
import { Star, User } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section id="reviews" className="py-20 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What Locals Say</h2>
          <div className="flex items-center justify-center gap-1 mb-2">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} className="w-6 h-6 text-yellow-500 fill-current" />
            ))}
          </div>
          <p className="text-slate-400">5.0 Star Rating in Uri</p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="bg-slate-800 rounded-xl p-8 relative">
            {/* Quote Icon decorative */}
            <div className="absolute -top-4 -left-4 w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
              <span className="text-2xl font-serif">"</span>
            </div>

            <div className="flex items-start gap-4">
               <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-slate-600 rounded-full flex items-center justify-center">
                    <User className="text-slate-300 w-6 h-6" />
                  </div>
               </div>
               <div>
                  <div className="flex items-center mb-2">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-4 h-4 text-yellow-500 fill-current" />
                    ))}
                  </div>
                  <p className="text-xl font-medium text-white italic mb-4">
                    “Good car hakeem”
                  </p>
                  <p className="text-slate-400 font-bold">– Local Customer</p>
               </div>
            </div>
          </div>
          
          <p className="text-center text-slate-500 mt-8 text-sm">
            More happy customers coming soon.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;