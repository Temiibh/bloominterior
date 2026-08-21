import React, { useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { BloomLogo } from './BloomLogo';

interface HeaderProps {
  onOpenBooking: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenBooking }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  return (
    <>
      {/* Main Sticky Navigation */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200 transition-all duration-300 shadow-xs">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 h-20 flex items-center justify-between">
          
          {/* Brand Logo */}
          <a href="#" className="group flex items-center py-1">
            <BloomLogo 
              className="text-slate-900 group-hover:text-indigo-600" 
              size="md" 
              showSubtitle={true}
              subtitleClassName="text-slate-500 group-hover:text-slate-700"
            />
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-8 lg:space-x-10 text-xs font-semibold uppercase tracking-widest text-slate-700">
            <a href="#portfolio" className="hover:text-indigo-600 transition-colors py-1">Portfolio</a>
            <a href="#services" className="hover:text-indigo-600 transition-colors py-1">Services</a>
            <a href="#testimonials" className="hover:text-indigo-600 transition-colors py-1">Praise</a>
          </nav>

          {/* CTA Buttons & Mobile Toggle */}
          <div className="flex items-center space-x-3">
            <button
              onClick={onOpenBooking}
              className="hidden sm:inline-flex items-center justify-center px-6 py-2.5 bg-indigo-600 text-white hover:bg-indigo-700 text-xs font-semibold tracking-widest uppercase transition-all duration-200 rounded-lg shadow-sm hover:shadow-md cursor-pointer"
            >
              Book Consultation
            </button>
            <button
              onClick={toggleMobileMenu}
              className="md:hidden p-2 text-slate-800 hover:text-indigo-600 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-6 py-6 space-y-4 animate-in fade-in slide-in-from-top-2 shadow-lg">
            <a 
              href="#portfolio" 
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm uppercase tracking-widest font-semibold text-slate-800 hover:text-indigo-600"
            >
              Portfolio
            </a>
            <a 
              href="#services" 
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm uppercase tracking-widest font-semibold text-slate-800 hover:text-indigo-600"
            >
              Services
            </a>
            <a 
              href="#testimonials" 
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm uppercase tracking-widest font-semibold text-slate-800 hover:text-indigo-600"
            >
              Praise
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full text-center py-3 bg-indigo-600 text-white text-xs uppercase tracking-widest font-semibold rounded-lg mt-4 flex items-center justify-center gap-2 shadow-sm"
            >
              Book Consultation <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </header>
    </>
  );
};
