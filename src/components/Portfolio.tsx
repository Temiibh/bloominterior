import React, { useState } from 'react';
import { Project } from '../types';
import { PROJECTS_DATA } from '../data';
import { ArrowUpRight } from 'lucide-react';

interface PortfolioProps {
  onSelectProject: (project: Project) => void;
}

export const Portfolio: React.FC<PortfolioProps> = ({ onSelectProject }) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'residential' | 'commercial'>('all');

  const filteredProjects = PROJECTS_DATA.filter((p) => {
    if (activeFilter === 'all') return true;
    return p.category === activeFilter;
  });

  return (
    <section id="portfolio" className="py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-slate-200">
          <div>
            <h2 className="font-serif text-3xl sm:text-5xl text-slate-900 font-medium">
              Selected Projects
            </h2>
          </div>

          {/* Categorization Filter Tabs */}
          <div className="mt-6 md:mt-0 flex flex-wrap gap-2">
            <button
              onClick={() => setActiveFilter('all')}
              className={`px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeFilter === 'all'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              All Projects
            </button>
            <button
              onClick={() => setActiveFilter('residential')}
              className={`px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeFilter === 'residential'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              Residential
            </button>
            <button
              onClick={() => setActiveFilter('commercial')}
              className={`px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeFilter === 'commercial'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              Commercial
            </button>
          </div>
        </div>

        {/* Asymmetrical Grid Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          {filteredProjects.map((project, index) => {
            // Asymmetrical column assignment
            let colClass = 'lg:col-span-6';
            if (index % 4 === 0) colClass = 'lg:col-span-8';
            else if (index % 4 === 1) colClass = 'lg:col-span-4';
            else if (index % 4 === 2) colClass = 'lg:col-span-5';
            else if (index % 4 === 3) colClass = 'lg:col-span-7';

            return (
              <div 
                key={project.id}
                onClick={() => onSelectProject(project)}
                className={`${colClass} group cursor-pointer transition-all duration-300 transform hover:-translate-y-1`}
              >
                <div className="img-zoom-container aspect-[16/10] sm:aspect-[4/3] lg:aspect-[16/10] rounded-2xl bg-slate-100 relative overflow-hidden shadow-md border border-slate-200">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity"></div>
                  
                  <div className="absolute bottom-6 left-6 right-6 text-white flex justify-between items-end">
                    <div>
                      <span className="text-[10px] uppercase tracking-widest bg-indigo-600 text-white px-3 py-1 rounded-md font-bold shadow-xs">
                        {project.categoryLabel}
                      </span>
                      <h3 className="font-serif text-xl sm:text-2xl font-medium mt-2.5 group-hover:text-indigo-300 transition-colors leading-tight">
                        {project.title}
                      </h3>
                      <p className="text-xs text-slate-300 font-normal mt-1">
                        {project.size} • {project.timeline}
                      </p>
                    </div>

                    <span className="w-10 h-10 rounded-lg bg-white/20 backdrop-blur-md flex items-center justify-center group-hover:bg-indigo-600 transition-colors shrink-0 ml-2">
                      <ArrowUpRight className="w-4 h-4 text-white" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
