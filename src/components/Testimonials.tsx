import React from 'react';
import { REVIEWS_DATA } from '../data';
import { Star, Quote } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-600">
            Client Words
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-slate-900 font-medium mt-2">
            Praise & Recognition
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS_DATA.map((rev) => (
            <div 
              key={rev.id}
              className="p-8 bg-slate-50 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between relative hover:shadow-md transition-shadow"
            >
              <div>
                <Quote className="w-8 h-8 text-indigo-200 mb-3" />
                <div className="flex text-amber-500 text-xs space-x-1 mb-4">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="font-serif italic text-slate-800 text-base leading-relaxed">
                  "{rev.quote}"
                </p>
              </div>

              <div className="mt-6 pt-6 border-t border-slate-200">
                <p className="font-bold text-xs text-slate-900 uppercase tracking-wider">
                  {rev.author}
                </p>
                <p className="text-[11px] text-slate-500 font-medium mt-0.5">
                  {rev.role} • {rev.location}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
