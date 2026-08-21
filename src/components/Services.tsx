import React from 'react';
import { SERVICE_PACKAGES } from '../data';
import { Check, ArrowRight } from 'lucide-react';

interface ServicesProps {
  onSelectPackage: (packageName: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectPackage }) => {
  return (
    <section id="services" className="py-24 bg-[#F8FAFC] border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICE_PACKAGES.map((pkg) => {
            const isFeatured = pkg.featured;

            return (
              <div 
                key={pkg.id}
                className={`rounded-2xl p-8 border flex flex-col justify-between transition-all duration-300 relative ${
                  isFeatured
                    ? 'bg-white border-2 border-indigo-600 shadow-xl md:-translate-y-2'
                    : 'bg-white border-slate-200 shadow-md hover:shadow-lg'
                }`}
              >
                {isFeatured && (
                  <div className="absolute -top-3.5 right-8 bg-indigo-600 text-white text-[10px] uppercase tracking-widest font-bold px-4 py-1 rounded-md shadow-xs">
                    Most Requested
                  </div>
                )}

                <div>
                  <div 
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 font-serif text-xl font-bold border ${
                      isFeatured 
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs' 
                        : 'bg-slate-100 text-indigo-600 border-slate-200'
                    }`}
                  >
                    {pkg.number}
                  </div>

                  <span className="text-[10px] uppercase tracking-widest text-indigo-600 font-bold">
                    {pkg.stage}
                  </span>
                  <h3 className="font-serif text-2xl text-slate-900 font-medium mt-1">
                    {pkg.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                    {pkg.description}
                  </p>
                  
                  <div className="my-6 border-t border-slate-200 pt-6">
                    <p className="text-xs uppercase tracking-wider font-bold text-slate-900 mb-4">
                      Included Deliverables:
                    </p>
                    <ul className="space-y-3 text-xs text-slate-600 font-medium">
                      {pkg.deliverables.map((item, idx) => (
                        <li key={idx} className="flex items-start">
                          <Check className="w-4 h-4 text-indigo-600 mr-2.5 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-200">
                  <p className="text-xs text-slate-500 font-medium">Estimated Timeline</p>
                  <p className="font-serif text-lg text-slate-900 font-bold">{pkg.timeline}</p>
                  
                  <button
                    onClick={() => onSelectPackage(pkg.title)}
                    className={`mt-4 w-full py-3 text-center text-xs uppercase tracking-widest font-bold rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-2 ${
                      isFeatured
                        ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md'
                        : 'border border-slate-300 text-slate-800 hover:bg-indigo-600 hover:text-white hover:border-indigo-600'
                    }`}
                  >
                    Select Package <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
