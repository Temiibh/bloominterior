import React, { useState } from 'react';
import { ROOM_VISUALIZER_OPTIONS } from '../data';
import { Sparkles, Layers, Sun, CheckCircle2, ArrowRight } from 'lucide-react';

interface InteriorVisualizerProps {
  onAttachConceptToBooking: (conceptName: string, style: string, materials: string[]) => void;
}

export const InteriorVisualizer: React.FC<InteriorVisualizerProps> = ({ onAttachConceptToBooking }) => {
  const [selectedOptionId, setSelectedOptionId] = useState<string>(ROOM_VISUALIZER_OPTIONS[0].id);
  const [selectedLighting, setSelectedLighting] = useState<string>('Warm Sunset 2700K');
  const [copiedConcept, setCopiedConcept] = useState<boolean>(false);

  const activeOption = ROOM_VISUALIZER_OPTIONS.find((o) => o.id === selectedOptionId) || ROOM_VISUALIZER_OPTIONS[0];

  const handleApplyToBooking = () => {
    onAttachConceptToBooking(activeOption.name, activeOption.styleName, activeOption.recommendedMaterials);
    setCopiedConcept(true);
    setTimeout(() => setCopiedConcept(false), 3000);
  };

  return (
    <section id="visualizer" className="py-24 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-indigo-50 px-4 py-1.5 rounded-full border border-indigo-200 text-indigo-700 text-xs font-bold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" /> Interactive Spatial Tool
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-slate-900 font-medium">
            Room Concept Synthesizer
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
            Experiment with architectural room typologies, material combinations, and lighting moods to synthesize your dream interior concept.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Column */}
          <div className="lg:col-span-5 space-y-6 bg-slate-50 p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm">
            
            {/* Step 1: Select Typology */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-900 block mb-3 flex items-center gap-2">
                <Layers className="w-4 h-4 text-indigo-600" /> 1. Select Space Typology
              </label>
              <div className="space-y-2">
                {ROOM_VISUALIZER_OPTIONS.map((opt) => {
                  const isSelected = opt.id === selectedOptionId;
                  return (
                    <button
                      key={opt.id}
                      onClick={() => setSelectedOptionId(opt.id)}
                      className={`w-full p-3.5 rounded-xl text-left border text-xs font-medium transition-all cursor-pointer flex items-center justify-between ${
                        isSelected
                          ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                          : 'bg-white text-slate-900 border-slate-200 hover:border-indigo-300'
                      }`}
                    >
                      <div>
                        <p className="font-serif text-sm font-semibold">{opt.name}</p>
                        <p className={`text-[10px] mt-0.5 ${isSelected ? 'text-indigo-100 font-medium' : 'text-slate-500'}`}>
                          {opt.category} • {opt.styleName}
                        </p>
                      </div>
                      {isSelected && <CheckCircle2 className="w-4 h-4 text-white" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Lighting Mood */}
            <div className="pt-2 border-t border-slate-200">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-900 block mb-3 flex items-center gap-2">
                <Sun className="w-4 h-4 text-indigo-600" /> 2. Lighting Atmosphere
              </label>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {['Warm Sunset 2700K', 'Gallery Diffused Light', 'Golden Hour Ray', 'Twilight Moody Tone'].map((light) => (
                  <button
                    key={light}
                    onClick={() => setSelectedLighting(light)}
                    className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer text-[11px] font-bold ${
                      selectedLighting === light
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-white text-slate-800 border-slate-200 hover:border-indigo-300'
                    }`}
                  >
                    {light}
                  </button>
                ))}
              </div>
            </div>

            {/* Action button */}
            <div className="pt-4 border-t border-slate-200">
              <button
                onClick={handleApplyToBooking}
                className="w-full py-3.5 bg-indigo-600 text-white hover:bg-indigo-700 text-xs uppercase tracking-widest font-bold rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                {copiedConcept ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Concept Attached to Booking Form!
                  </>
                ) : (
                  <>
                    Attach Concept to Consultation <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
              <p className="text-[10px] text-slate-500 text-center mt-2 font-medium">
                Auto-populates this space specification into your booking inquiry.
              </p>
            </div>

          </div>

          {/* Visual Display Preview */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-md space-y-6">
            
            <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <img 
                src={activeOption.image} 
                alt={activeOption.name} 
                className="w-full h-full object-cover transition-all duration-700"
              />
              <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-lg text-[10px] uppercase tracking-widest text-white font-bold border border-slate-700 shadow-xs">
                {activeOption.styleName} • {selectedLighting}
              </div>
            </div>

            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-600">
                Synthesized Architectural Specification
              </span>
              <h3 className="font-serif text-2xl text-slate-900 font-medium mt-1">
                {activeOption.name}
              </h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                {activeOption.description}
              </p>
            </div>

            {/* Key Features & Materials */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                <p className="text-[11px] uppercase tracking-wider font-bold text-slate-900 mb-2">
                  Key Architectural Features:
                </p>
                <ul className="space-y-1.5 text-xs text-slate-600 font-medium">
                  {activeOption.keyFeatures.map((feat, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-600"></span>
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                <p className="text-[11px] uppercase tracking-wider font-bold text-slate-900 mb-2">
                  Material Swatches & Textures:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {activeOption.recommendedMaterials.map((mat, i) => (
                    <span key={i} className="px-2.5 py-1 bg-white border border-slate-200 rounded-md text-[11px] text-slate-800 font-semibold shadow-2xs">
                      {mat}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
