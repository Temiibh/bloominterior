import React, { useState } from 'react';
import { Project } from './types';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Portfolio } from './components/Portfolio';
import { CaseStudyModal } from './components/CaseStudyModal';
import { Services } from './components/Services';
import { Testimonials } from './components/Testimonials';
import { BookingForm } from './components/BookingForm';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedPackage, setSelectedPackage] = useState<string>('Residential - Full Home');
  const [conceptNotes, setConceptNotes] = useState<string>('');

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenBooking = () => {
    scrollToSection('booking');
  };

  const handleExploreGallery = () => {
    scrollToSection('portfolio');
  };

  const handleRequestSimilar = (projectTitle: string) => {
    setSelectedProject(null);
    setConceptNotes(`Interested in a similar spatial concept as "${projectTitle}".`);
    scrollToSection('booking');
  };

  const handleSelectPackage = (packageName: string) => {
    if (packageName.includes('Commercial')) {
      setSelectedPackage('Commercial - Retail Atelier');
    } else {
      setSelectedPackage('Residential - Full Home');
    }
    setConceptNotes(`Inquiry regarding package: "${packageName}".`);
    scrollToSection('booking');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-indigo-600 selection:text-white">
      {/* Header Navigation */}
      <Header 
        onOpenBooking={handleOpenBooking} 
      />

      {/* Hero Section */}
      <Hero 
        onOpenBooking={handleOpenBooking} 
        onExploreGallery={handleExploreGallery} 
      />

      {/* Curated Works Portfolio */}
      <Portfolio onSelectProject={(project) => setSelectedProject(project)} />

      {/* Tailored Service Packages */}
      <Services onSelectPackage={handleSelectPackage} />

      {/* Client Praise & Reviews */}
      <Testimonials />

      {/* Interactive Consultation Booking Form */}
      <BookingForm 
        initialServicePackage={selectedPackage}
        initialConceptNotes={conceptNotes}
      />

      {/* Footer */}
      <Footer />

      {/* Case Study Detail Modal */}
      <CaseStudyModal 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
        onRequestSimilar={handleRequestSimilar}
      />
    </div>
  );
}
