import React from 'react';
import { Project } from '../types';
import { X, ArrowRight, MapPin, Clock, Maximize2, UserCheck } from 'lucide-react';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
  onRequestSimilar: (projectTitle: string) => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ project, onClose, onRequestSimilar }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-in fade-in">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 relative p-6 sm:p-10 my-8">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 w-10 h-10 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-800 hover:bg-slate-900 hover:text-white transition-colors cursor-pointer z-10"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Content */}
        <div>
          <span className="text-[10px] uppercase tracking-widest text-indigo-700 font-bold bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-md inline-block mb-2">
            {project.categoryLabel}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-slate-900 font-medium mb-4 pr-8">
            {project.title}
          </h2>

          {/* Featured Image */}
          <div className="aspect-[16/9] rounded-2xl overflow-hidden mb-6 border border-slate-200 shadow-md bg-slate-100">
            <img 
              src={project.image} 
              alt={project.title} 
              className="w-full h-full object-cover"
            />
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6 p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs">
            <div>
              <span className="text-slate-500 flex items-center gap-1 uppercase tracking-wider text-[10px] font-bold mb-1">
                <MapPin className="w-3.5 h-3.5 text-indigo-600" /> Location
              </span>
              <span className="font-semibold text-slate-900 text-xs sm:text-sm">{project.location}</span>
            </div>
            <div>
              <span className="text-slate-500 flex items-center gap-1 uppercase tracking-wider text-[10px] font-bold mb-1">
                <Maximize2 className="w-3.5 h-3.5 text-indigo-600" /> Project Scale
              </span>
              <span className="font-semibold text-slate-900 text-xs sm:text-sm">{project.size}</span>
            </div>
            <div>
              <span className="text-slate-500 flex items-center gap-1 uppercase tracking-wider text-[10px] font-bold mb-1">
                <Clock className="w-3.5 h-3.5 text-indigo-600" /> Execution Time
              </span>
              <span className="font-semibold text-slate-900 text-xs sm:text-sm">{project.timeline}</span>
            </div>
            <div>
              <span className="text-slate-500 flex items-center gap-1 uppercase tracking-wider text-[10px] font-bold mb-1">
                <UserCheck className="w-3.5 h-3.5 text-indigo-600" /> Lead Designer
              </span>
              <span className="font-semibold text-slate-900 text-xs sm:text-sm">Elena Rostova</span>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h4 className="font-serif text-xl font-semibold text-slate-900 mb-2">Design Narrative</h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                {project.description}
              </p>
            </div>

            <div>
              <h4 className="font-serif text-xl font-semibold text-slate-900 mb-3">Material & Texture Swatches</h4>
              <div className="flex flex-wrap gap-2">
                {project.materials.map((material, idx) => (
                  <span 
                    key={idx}
                    className="px-3 py-1.5 bg-slate-100 border border-slate-200 rounded-lg text-xs text-slate-800 font-semibold flex items-center gap-2"
                  >
                    <span className="w-2 h-2 rounded-full bg-indigo-600"></span>
                    {material}
                  </span>
                ))}
              </div>
            </div>

            {project.testimonial && (
              <div className="p-5 bg-indigo-50/60 border-l-4 border-indigo-600 rounded-r-xl border-y border-r border-indigo-100">
                <p className="font-serif italic text-xs sm:text-sm text-slate-800">
                  "{project.testimonial}"
                </p>
                <p className="text-[10px] text-indigo-900 uppercase tracking-wider font-bold mt-2">
                  — {project.author}
                </p>
              </div>
            )}

            <div className="pt-4 border-t border-slate-200">
              <button
                onClick={() => onRequestSimilar(project.title)}
                className="w-full py-4 text-center bg-indigo-600 text-white text-xs uppercase tracking-widest font-bold rounded-xl hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                Request Similar Interior Concept <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
