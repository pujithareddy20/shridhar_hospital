import React, { useState } from 'react';
import { SEOHead } from '../components/layout/SEOHead';
import { SectionHeading } from '../components/common/SectionHeading';
import { DoctorCard } from '../components/cards/DoctorCard';
import { useHospital } from '../context/HospitalContext';
import { ShieldAlert, Search } from 'lucide-react';
import { Modal } from '../components/common/Modal';
import { AppointmentForm } from '../components/forms/AppointmentForm';

export const Doctors: React.FC = () => {
  const { doctors } = useHospital();
  const [searchQuery, setSearchQuery] = useState('');
  const [bookingDoctor, setBookingDoctor] = useState<string | null>(null);

  const filteredDoctors = doctors.filter(
    (d) =>
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.specialization.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <SEOHead
        title="Our Doctors & Medical Specialists"
        description="Meet the practicing doctors at Sridhar Multi Speciality Hospital, Santosh Nagar, including Dr. Sreekanth, Dr. T. Narendra, and Dr. Pallavi P."
        canonicalPath="/doctors"
      />
      <main id="main-content" className="py-12 sm:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header */}
          <SectionHeading
            badge="Medical Team"
            title="Practicing Doctors & Specialists"
            subtitle="Doctors identified in preliminary research for Sridhar Multi Speciality Hospital. Detailed credentials to be confirmed upon launch."
          />

          {/* Search bar & Disclaimer */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search doctors by name..."
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-brand-700 transition-colors"
              />
            </div>

            <div className="flex items-center gap-2 text-xs text-amber-800 bg-amber-50 px-3.5 py-2 rounded-xl border border-amber-200/80 w-full md:w-auto">
              <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Doctor information, qualifications and registration numbers to be confirmed.</span>
            </div>
          </div>

          {/* Doctors Grid */}
          {filteredDoctors.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredDoctors.map((doctor) => (
                <DoctorCard
                  key={doctor.id}
                  doctor={doctor}
                  onBookClick={(name) => setBookingDoctor(name)}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-slate-200 p-10 text-center space-y-3 max-w-xl mx-auto shadow-sm">
              <h3 className="font-bold text-slate-900 text-lg">No doctor profiles found</h3>
              <p className="text-slate-500 text-sm">
                No active doctor profiles match your search criteria. Please adjust your query or contact the front desk directly.
              </p>
            </div>
          )}

          {/* Verification Statement */}
          <div className="bg-white rounded-3xl border border-slate-200 p-8 text-center max-w-3xl mx-auto space-y-3 shadow-sm">
            <h3 className="text-lg font-bold font-heading text-slate-900">
              Are you a practicing doctor at Sridhar Hospital?
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Official hospital credentials, degrees (MBBS, MS, DNB, etc.), years of clinical experience, and consultation hours will be updated in this section after review by the hospital administration.
            </p>
          </div>
        </div>

        {/* Appointment Booking Modal */}
        <Modal
          isOpen={Boolean(bookingDoctor)}
          onClose={() => setBookingDoctor(null)}
          title={`Consultation Request with ${bookingDoctor || 'Doctor'}`}
          maxWidth="2xl"
        >
          {bookingDoctor && (
            <AppointmentForm
              defaultDoctor={bookingDoctor}
              onSuccess={() => setBookingDoctor(null)}
            />
          )}
        </Modal>
      </main>
    </>
  );
};
