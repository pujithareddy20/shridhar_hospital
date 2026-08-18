import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { SEOHead } from '../components/layout/SEOHead';
import { SectionHeading } from '../components/common/SectionHeading';
import { useHospital } from '../context/HospitalContext';
import { Button } from '../components/common/Button';
import { DoctorCard } from '../components/cards/DoctorCard';
import { Modal } from '../components/common/Modal';
import { AppointmentForm } from '../components/forms/AppointmentForm';
import {
  Calendar,
  CheckCircle2,
  ChevronLeft,
  Phone,
  ShieldAlert,
  Activity,
  Heart,
  Stethoscope,
  Clock,
  ArrowRight,
} from 'lucide-react';

export const SpecialtyDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { specialties, doctors, info, loading } = useHospital();
  const [bookingDoctor, setBookingDoctor] = useState<string | null>(null);
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false);

  const specialty = specialties.find(
    (s) => s.slug === slug || s.id === slug || s.name.toLowerCase() === slug?.toLowerCase()
  );

  // Filter doctors that match this specialty
  const matchedDoctors = doctors.filter((doc) => {
    if (!specialty) return false;
    const specName = specialty.name.toLowerCase();
    const docSpec = doc.specialization.toLowerCase();
    return docSpec.includes(specName) || specName.includes('medicine');
  });

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Activity':
        return <Activity className="w-8 h-8 text-brand-700" />;
      case 'Heart':
        return <Heart className="w-8 h-8 text-rose-600" />;
      case 'Stethoscope':
        return <Stethoscope className="w-8 h-8 text-teal-600" />;
      default:
        return <Clock className="w-8 h-8 text-brand-700" />;
    }
  };

  if (loading) {
    return (
      <div className="py-20 bg-slate-50 text-center">
        <div className="max-w-md mx-auto p-8 space-y-4">
          <div className="w-12 h-12 rounded-full border-4 border-teal-600 border-t-transparent animate-spin mx-auto" />
          <p className="text-slate-600 text-sm font-medium">Loading specialty details...</p>
        </div>
      </div>
    );
  }

  if (!specialty) {
    return (
      <>
        <SEOHead title="Specialty Not Found" canonicalPath="/specialities" />
        <main className="py-20 bg-slate-50 min-h-[60vh] flex items-center justify-center">
          <div className="max-w-md mx-auto text-center bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <h1 className="text-2xl font-bold text-slate-900 font-heading">Specialty Not Found</h1>
            <p className="text-slate-600 text-sm">
              The requested clinical specialty details are unavailable or to be confirmed by the hospital.
            </p>
            <Link to="/specialities">
              <Button variant="primary" size="md" leftIcon={<ChevronLeft className="w-4 h-4" />}>
                Back to All Specialities
              </Button>
            </Link>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <SEOHead
        title={`${specialty.title || specialty.name} - Sridhar Multi Speciality Hospital`}
        description={`${specialty.shortDescription} Speciality consultations at Sridhar Multi Speciality Hospital in Santosh Nagar, Hyderabad.`}
        canonicalPath={`/specialities/${specialty.slug}`}
      />
      <main id="main-content" className="py-12 sm:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Breadcrumb back link */}
          <div>
            <Link
              to="/specialities"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-teal-900 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Back to Specialities Overview</span>
            </Link>
          </div>

          {/* Top Banner / Hero */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-card">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-2xl bg-teal-50 flex items-center justify-center border border-teal-100 shadow-xs">
                  {getIcon(specialty.iconName)}
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-700 block">
                    Specialized Clinical Department
                  </span>
                  <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 leading-tight">
                    {specialty.title || specialty.name}
                  </h1>
                </div>
              </div>

              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                {specialty.fullDescription || specialty.shortDescription}
              </p>

              {/* Key Features List */}
              {specialty.features && specialty.features.length > 0 && (
                <div className="space-y-2 pt-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Clinical Focus Areas:
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {specialty.features.map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-4 flex flex-wrap gap-3">
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => setIsAppointmentModalOpen(true)}
                  leftIcon={<Calendar className="w-4 h-4" />}
                >
                  Request {specialty.name} Consultation
                </Button>

                <a href={`tel:${info.phoneRaw}`}>
                  <Button
                    variant="secondary"
                    size="md"
                    leftIcon={<Phone className="w-4 h-4 text-teal-700" />}
                  >
                    Call {info.phone}
                  </Button>
                </a>
              </div>
            </div>

            {/* Right: Specialty Image Visual */}
            <div className="lg:col-span-5 relative rounded-3xl overflow-hidden shadow-lg aspect-4/3 bg-slate-100 border border-slate-200">
              <img
                src={
                  specialty.imageUrl ||
                  'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=800&q=80'
                }
                alt={specialty.name}
                className="w-full h-full object-cover"
                loading="eager"
              />
            </div>
          </div>

          {/* Practicing Specialists for this Specialty */}
          <div className="space-y-6">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200">
              <div>
                <h2 className="text-2xl font-bold font-heading text-slate-900">
                  {specialty.name} Physicians & Doctors
                </h2>
                <p className="text-xs text-slate-500">
                  Practicing doctors identified for this discipline
                </p>
              </div>
            </div>

            {matchedDoctors.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {matchedDoctors.map((doc) => (
                  <DoctorCard
                    key={doc.id}
                    doctor={doc}
                    onBookClick={(name) => setBookingDoctor(name)}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-3xl border border-slate-200 p-8 text-center space-y-3">
                <p className="text-slate-600 text-sm">
                  Doctors for this department are available on consultation. Call {info.phone} to confirm availability.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Appointment Booking Modal for Specialty */}
        <Modal
          isOpen={isAppointmentModalOpen || Boolean(bookingDoctor)}
          onClose={() => {
            setIsAppointmentModalOpen(false);
            setBookingDoctor(null);
          }}
          title={`Appointment Request - ${specialty.name}`}
          maxWidth="2xl"
        >
          <AppointmentForm
            defaultDepartment={specialty.name}
            defaultDoctor={bookingDoctor || undefined}
            onSuccess={() => {
              setIsAppointmentModalOpen(false);
              setBookingDoctor(null);
            }}
          />
        </Modal>
      </main>
    </>
  );
};
