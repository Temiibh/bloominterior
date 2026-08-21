import React, { useState } from 'react';
import { UploadCloud, FileImage, Trash2, CheckCircle, Send, Calendar, Clock, AlertCircle } from 'lucide-react';

interface BookingFormProps {
  initialServicePackage?: string;
  initialConceptNotes?: string;
}

export const BookingForm: React.FC<BookingFormProps> = ({ initialServicePackage, initialConceptNotes }) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  
  // Form State
  const [clientName, setClientName] = useState<string>('');
  const [clientEmail, setClientEmail] = useState<string>('');
  const [clientPhone, setClientPhone] = useState<string>('');
  const [clientLocation, setClientLocation] = useState<string>('');
  const [contactMethod, setContactMethod] = useState<'email' | 'phone' | 'whatsapp'>('email');

  const [propertyType, setPropertyType] = useState<string>(initialServicePackage || 'Residential - Full Home');
  const [budget, setBudget] = useState<string>('₦50,000,000 - ₦150,000,000');
  const [timeline, setTimeline] = useState<string>('Q4 2026');
  const [selectedStyles, setSelectedStyles] = useState<string[]>(['Warm Minimalist']);

  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);

  const [bookingDate, setBookingDate] = useState<string>('');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('10:00 AM WAT');
  const [medium, setMedium] = useState<'Virtual Video Session' | 'Lagos Studio (Victoria Island)' | 'Abuja Studio (Maitama)'>('Virtual Video Session');
  const [notes, setNotes] = useState<string>(initialConceptNotes || '');

  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);

  const timeSlots = ['10:00 AM WAT', '01:30 PM WAT', '03:30 PM WAT', '05:00 PM WAT'];

  const handleStyleToggle = (style: string) => {
    if (selectedStyles.includes(style)) {
      setSelectedStyles(selectedStyles.filter((s) => s !== style));
    } else {
      setSelectedStyles([...selectedStyles, style]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setUploadedFiles((prev) => [...prev, ...newFiles]);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files) {
      const newFiles = Array.from(e.dataTransfer.files);
      setUploadedFiles((prev) => [...prev, ...newFiles]);
    }
  };

  const handleRemoveFile = (index: number) => {
    setUploadedFiles(uploadedFiles.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuccessModal(true);
  };

  const handleResetForm = () => {
    setShowSuccessModal(false);
    setCurrentStep(1);
    setClientName('');
    setClientEmail('');
    setClientPhone('');
    setClientLocation('');
    setUploadedFiles([]);
    setNotes('');
  };

  return (
    <section id="booking" className="py-24 relative bg-slate-50">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12">
        
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-600">
            Start Your Journey
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-slate-900 font-medium mt-2">
            Book a Design Consultation
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3 max-w-xl mx-auto">
            Share your vision, project scale, and room photos. Our principal design team will review your inquiry prior to our introductory session.
          </p>
        </div>

        {/* Multi-Step Form Container */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xl">
          
          {/* Step Progress Bar */}
          <div className="mb-10">
            <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
              <span className={currentStep >= 1 ? 'text-indigo-600' : ''}>01. Details</span>
              <span className={currentStep >= 2 ? 'text-indigo-600' : ''}>02. Scope</span>
              <span className={currentStep >= 3 ? 'text-indigo-600' : ''}>03. Upload Photos</span>
              <span className={currentStep >= 4 ? 'text-indigo-600' : ''}>04. Schedule</span>
            </div>
            <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
              <div 
                className="bg-indigo-600 h-full transition-all duration-500"
                style={{ width: `${(currentStep / 4) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            
            {/* STEP 1: Details */}
            {currentStep === 1 && (
              <div className="space-y-6 animate-in fade-in">
                <h3 className="font-serif text-2xl text-slate-900 font-bold pb-2 border-b border-slate-200">
                  Client Information
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">
                      Full Name *
                    </label>
                    <input 
                      type="text" 
                      required 
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="e.g. Evelyn Vance" 
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:border-indigo-600 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">
                      Email Address *
                    </label>
                    <input 
                      type="email" 
                      required 
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      placeholder="e.g. evelyn@example.com" 
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:border-indigo-600 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">
                      Phone Number *
                    </label>
                    <input 
                      type="tel" 
                      required 
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      placeholder="+234 803 000 0000" 
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:border-indigo-600 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">
                      Project Location / City *
                    </label>
                    <input 
                      type="text" 
                      required 
                      value={clientLocation}
                      onChange={(e) => setClientLocation(e.target.value)}
                      placeholder="e.g. Ikoyi, Victoria Island, Lagos or Maitama, Abuja" 
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:border-indigo-600 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">
                    Preferred Contact Method
                  </label>
                  <div className="flex space-x-6 text-xs text-slate-900 font-medium pt-1">
                    <label className="flex items-center cursor-pointer">
                      <input 
                        type="radio" 
                        name="contact" 
                        checked={contactMethod === 'email'} 
                        onChange={() => setContactMethod('email')}
                        className="accent-indigo-600 mr-2" 
                      /> Email
                    </label>
                    <label className="flex items-center cursor-pointer">
                      <input 
                        type="radio" 
                        name="contact" 
                        checked={contactMethod === 'phone'} 
                        onChange={() => setContactMethod('phone')}
                        className="accent-indigo-600 mr-2" 
                      /> Phone Call
                    </label>
                    <label className="flex items-center cursor-pointer">
                      <input 
                        type="radio" 
                        name="contact" 
                        checked={contactMethod === 'whatsapp'} 
                        onChange={() => setContactMethod('whatsapp')}
                        className="accent-indigo-600 mr-2" 
                      /> WhatsApp
                    </label>
                  </div>
                </div>

                <div className="pt-6 flex justify-end">
                  <button 
                    type="button" 
                    onClick={() => setCurrentStep(2)} 
                    className="px-8 py-3.5 bg-indigo-600 text-white hover:bg-indigo-700 text-xs uppercase tracking-widest font-bold rounded-xl transition-colors cursor-pointer shadow-md"
                  >
                    Next: Project Scope →
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: Scope */}
            {currentStep === 2 && (
              <div className="space-y-6 animate-in fade-in">
                <h3 className="font-serif text-2xl text-slate-900 font-bold pb-2 border-b border-slate-200">
                  Project Scope & Requirements
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">
                      Property Type *
                    </label>
                    <select 
                      value={propertyType}
                      onChange={(e) => setPropertyType(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:border-indigo-600 transition-colors"
                    >
                      <option value="Residential - Full Home">Residential - Full Home Estate</option>
                      <option value="Residential - Single Room/Renovation">Residential - Kitchen / Living Suite</option>
                      <option value="Commercial - Retail Atelier">Commercial - Retail & Boutique Shop</option>
                      <option value="Commercial - Hospitality">Commercial - Restaurant / Dining Venue</option>
                      <option value="Commercial - Corporate HQ">Commercial - Corporate Office</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">
                      Estimated Investment Budget *
                    </label>
                    <select 
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:border-indigo-600 transition-colors"
                    >
                      <option value="₦20,000,000 - ₦50,000,000">₦20,000,000 – ₦50,000,000</option>
                      <option value="₦50,000,000 - ₦150,000,000">₦50,000,000 – ₦150,000,000</option>
                      <option value="₦150,000,000 - ₦300,000,000">₦150,000,000 – ₦300,000,000</option>
                      <option value="₦300,000,000+">₦300,000,000+</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">
                    Desired Timeline
                  </label>
                  <select 
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:border-indigo-600 transition-colors"
                  >
                    <option value="Immediate (1-2 Months)">Immediate (Next 1–2 Months)</option>
                    <option value="Q4 2026">Q4 2026</option>
                    <option value="Q1 2027">Q1 2027</option>
                    <option value="Exploratory / Flexible">Exploratory / Flexible</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">
                    Aesthetic Preference
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-medium">
                    {['Warm Minimalist', 'Japandi Organic', 'Modern Classic', 'Industrial Luxury'].map((style) => (
                      <label key={style} className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center cursor-pointer hover:border-indigo-300">
                        <input 
                          type="checkbox" 
                          checked={selectedStyles.includes(style)}
                          onChange={() => handleStyleToggle(style)}
                          className="accent-indigo-600 mr-2" 
                        /> {style}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="pt-6 flex justify-between">
                  <button 
                    type="button" 
                    onClick={() => setCurrentStep(1)} 
                    className="px-6 py-3 border border-slate-300 text-slate-800 text-xs uppercase tracking-widest font-bold rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    ← Back
                  </button>
                  <button 
                    type="button" 
                    onClick={() => setCurrentStep(3)} 
                    className="px-8 py-3.5 bg-indigo-600 text-white hover:bg-indigo-700 text-xs uppercase tracking-widest font-bold rounded-xl transition-colors cursor-pointer shadow-md"
                  >
                    Next: Upload Photos →
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Upload Photos */}
            {currentStep === 3 && (
              <div className="space-y-6 animate-in fade-in">
                <h3 className="font-serif text-2xl text-slate-900 font-bold pb-2 border-b border-slate-200">
                  Upload Room Photos & Blueprints
                </h3>
                <p className="text-xs text-slate-600 font-medium">
                  Attach current space photos or developer blueprints (.JPG, .PNG, .PDF up to 25MB).
                </p>

                {/* Drag & Drop Area */}
                <div 
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={handleDrop}
                  onClick={() => document.getElementById('room-file-input')?.click()}
                  className="border-2 border-dashed border-indigo-300 bg-indigo-50/50 rounded-2xl p-8 text-center transition-all hover:bg-indigo-50 cursor-pointer"
                >
                  <UploadCloud className="w-10 h-10 text-indigo-600 mx-auto mb-3" />
                  <p className="font-serif text-base text-slate-900 font-semibold">
                    Drag & Drop files here, or <span className="text-indigo-600 underline">browse</span>
                  </p>
                  <p className="text-[11px] text-slate-500 font-medium mt-1">
                    Supports high-res photographs, CAD PDFs, or iPhone spatial scans
                  </p>
                  <input 
                    type="file" 
                    id="room-file-input" 
                    multiple 
                    accept="image/*,.pdf" 
                    onChange={handleFileChange}
                    className="hidden" 
                  />
                </div>

                {/* File Preview List */}
                {uploadedFiles.length > 0 && (
                  <div className="space-y-2 pt-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-900">
                      Attached Files ({uploadedFiles.length}):
                    </p>
                    {uploadedFiles.map((file, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs">
                        <div className="flex items-center space-x-3">
                          <FileImage className="w-5 h-5 text-indigo-600" />
                          <div>
                            <p className="font-bold text-slate-900">{file.name}</p>
                            <p className="text-[10px] text-slate-500 font-medium">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
                          </div>
                        </div>
                        <button 
                          type="button" 
                          onClick={() => handleRemoveFile(idx)} 
                          className="text-slate-400 hover:text-red-500 text-xs cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <div className="pt-6 flex justify-between">
                  <button 
                    type="button" 
                    onClick={() => setCurrentStep(2)} 
                    className="px-6 py-3 border border-slate-300 text-slate-800 text-xs uppercase tracking-widest font-bold rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    ← Back
                  </button>
                  <button 
                    type="button" 
                    onClick={() => setCurrentStep(4)} 
                    className="px-8 py-3.5 bg-indigo-600 text-white hover:bg-indigo-700 text-xs uppercase tracking-widest font-bold rounded-xl transition-colors cursor-pointer shadow-md"
                  >
                    Next: Choose Date →
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4: Schedule Date */}
            {currentStep === 4 && (
              <div className="space-y-6 animate-in fade-in">
                <h3 className="font-serif text-2xl text-slate-900 font-bold pb-2 border-b border-slate-200">
                  Schedule Consultation Date
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-900 mb-2 flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-indigo-600" /> Select Date
                    </label>
                    <input 
                      type="date" 
                      required
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:border-indigo-600 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-900 mb-2 flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-indigo-600" /> Available Time Slot
                    </label>
                    <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
                      {timeSlots.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedTimeSlot(slot)}
                          className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                            selectedTimeSlot === slot
                              ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                              : 'bg-slate-50 text-slate-800 border-slate-200 hover:border-indigo-300'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">
                    Consultation Medium
                  </label>
                  <div className="flex flex-wrap gap-4 text-xs text-slate-900 font-medium">
                    <label className="flex items-center cursor-pointer">
                      <input 
                        type="radio" 
                        name="medium" 
                        checked={medium === 'Virtual Video Session'}
                        onChange={() => setMedium('Virtual Video Session')}
                        className="accent-indigo-600 mr-2" 
                      /> Virtual Video Session
                    </label>
                    <label className="flex items-center cursor-pointer">
                      <input 
                        type="radio" 
                        name="medium" 
                        checked={medium === 'Lagos Studio (Victoria Island)'}
                        onChange={() => setMedium('Lagos Studio (Victoria Island)')}
                        className="accent-indigo-600 mr-2" 
                      /> Lagos Studio (Victoria Island)
                    </label>
                    <label className="flex items-center cursor-pointer">
                      <input 
                        type="radio" 
                        name="medium" 
                        checked={medium === 'Abuja Studio (Maitama)'}
                        onChange={() => setMedium('Abuja Studio (Maitama)')}
                        className="accent-indigo-600 mr-2" 
                      /> Abuja Studio (Maitama)
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">
                    Special Architectural Notes / Message
                  </label>
                  <textarea 
                    rows={3} 
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Tell us about specific room dimensions, structural goals, or inspiration links..." 
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:border-indigo-600 transition-colors"
                  ></textarea>
                </div>

                <div className="pt-6 flex justify-between">
                  <button 
                    type="button" 
                    onClick={() => setCurrentStep(3)} 
                    className="px-6 py-3 border border-slate-300 text-slate-800 text-xs uppercase tracking-widest font-bold rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    ← Back
                  </button>
                  <button 
                    type="submit" 
                    className="px-10 py-4 bg-indigo-600 text-white hover:bg-indigo-700 text-xs uppercase tracking-widest font-bold rounded-xl transition-all shadow-md flex items-center gap-2 cursor-pointer"
                  >
                    Confirm & Reserve Consultation <Send className="w-4 h-4 ml-1" />
                  </button>
                </div>
              </div>
            )}

          </form>

        </div>
      </div>

      {/* SUCCESS CONFIRMATION MODAL */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 text-center shadow-2xl border border-slate-200">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-emerald-600" />
            </div>
            <span className="text-[10px] uppercase tracking-widest text-indigo-600 font-bold">
              Inquiry Confirmed
            </span>
            <h3 className="font-serif text-3xl text-slate-900 font-bold mt-1">
              Consultation Scheduled
            </h3>
            <p className="text-xs text-slate-600 mt-3 leading-relaxed">
              Thank you {clientName || 'Valued Client'}. We have received your project scope and room attachment. A confirmation email and calendar invitation have been dispatched to <span className="font-bold text-slate-900">{clientEmail || 'your email'}</span>.
            </p>

            {/* Lead Routing Details */}
            <div className="mt-6 p-4 bg-slate-50 rounded-2xl border border-slate-200 text-left text-xs space-y-1.5">
              <p className="font-bold text-slate-900 flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 text-indigo-600" /> Lead Notification Dispatched:
              </p>
              <p className="text-slate-600 text-[11px]">
                Internal Routing: <span className="font-mono text-slate-900 font-semibold">#leads-bloom-nigeria</span>
              </p>
              <p className="text-slate-600 text-[11px]">
                Assigned Lead Architect: <span className="font-semibold text-slate-900">Arc. Elena Adeleke, MNIA</span>
              </p>
              <p className="text-slate-600 text-[11px]">
                Date & Time: <span className="font-semibold text-slate-900">{bookingDate || 'Upcoming'} @ {selectedTimeSlot} ({medium})</span>
              </p>
            </div>

            <button 
              onClick={handleResetForm} 
              className="mt-6 px-8 py-3 bg-indigo-600 text-white hover:bg-indigo-700 text-xs uppercase tracking-widest font-bold rounded-xl transition-colors w-full cursor-pointer shadow-md"
            >
              Return to Website
            </button>
          </div>
        </div>
      )}

    </section>
  );
};
