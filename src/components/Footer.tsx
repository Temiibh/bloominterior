import React, { useState } from 'react';
import { Instagram, Linkedin, Check } from 'lucide-react';
import { BloomLogo } from './BloomLogo';

export const Footer: React.FC = () => {
  const [newsletterEmail, setNewsletterEmail] = useState<string>('');
  const [subscribed, setSubscribed] = useState<boolean>(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setNewsletterEmail('');
      }, 4000);
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-100 pt-20 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-slate-800">
          
          {/* Brand Statement */}
          <div className="lg:col-span-5 space-y-6">
            <BloomLogo 
              className="text-white" 
              size="lg" 
              showSubtitle={true}
              subtitleClassName="text-slate-400"
            />
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed font-normal">
              Bloom Interior Studio is a premier Nigerian interior architecture practice specializing in refined residential estates, executive penthouses, and luxury commercial spaces across Lagos, Abuja, and West Africa.
            </p>
            <div className="flex space-x-3 text-slate-300 text-sm pt-2">
              <a 
                href="#instagram" 
                aria-label="Instagram"
                className="w-9 h-9 rounded-lg border border-slate-700 flex items-center justify-center hover:bg-indigo-600 hover:border-indigo-600 hover:text-white transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="#pinterest" 
                aria-label="Pinterest"
                className="w-9 h-9 rounded-lg border border-slate-700 flex items-center justify-center hover:bg-indigo-600 hover:border-indigo-600 hover:text-white transition-colors font-serif font-bold text-xs"
              >
                P
              </a>
              <a 
                href="#linkedin" 
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-lg border border-slate-700 flex items-center justify-center hover:bg-indigo-600 hover:border-indigo-600 hover:text-white transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Locations */}
          <div className="lg:col-span-3 space-y-3 text-xs">
            <p className="font-bold uppercase tracking-widest text-indigo-400 mb-4">Studios</p>
            <p className="text-slate-200 font-semibold">Lagos</p>
            <p className="text-slate-400">14 Ahmadu Bello Way, Victoria Island</p>
            <p className="text-slate-200 font-semibold pt-3">Abuja</p>
            <p className="text-slate-400">8 Transcorp Blvd, Maitama</p>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-4 space-y-4">
            <p className="font-bold text-xs uppercase tracking-widest text-indigo-400">Editorial Journal</p>
            <p className="text-xs text-slate-400">Receive seasonal architectural monographs and material studies.</p>
            
            <form onSubmit={handleSubscribe} className="flex items-center bg-slate-800/80 rounded-xl p-1.5 border border-slate-700">
              <input 
                type="email" 
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email" 
                className="bg-transparent px-3 text-xs text-white placeholder:text-slate-500 focus:outline-none w-full"
              />
              <button 
                type="submit" 
                className={`px-5 py-2.5 text-xs uppercase tracking-wider font-bold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  subscribed 
                    ? 'bg-emerald-600 text-white' 
                    : 'bg-indigo-600 text-white hover:bg-indigo-500'
                }`}
              >
                {subscribed ? <span className="flex items-center gap-1"><Check className="w-3.5 h-3.5" /> Subscribed</span> : 'Subscribe'}
              </button>
            </form>
          </div>

        </div>

        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-[11px] text-slate-500 font-medium">
          <p>© 2026 Bloom Interior Studio. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <a href="#privacy" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-slate-300 transition-colors">Terms of Service</a>
            <a href="#press" className="hover:text-slate-300 transition-colors">Press Enquiries</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
