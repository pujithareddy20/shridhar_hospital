import React from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../components/layout/SEOHead';
import { SectionHeading } from '../components/common/SectionHeading';
import { SpecialtyCard } from '../components/cards/SpecialtyCard';
import { ServiceCard } from '../components/cards/ServiceCard';
import { Button } from '../components/common/Button';
import { useHospital } from '../context/HospitalContext';
import { Calendar, Phone, Plus, ShieldAlert } from 'lucide-react';

export const Specialities: React.FC = () => {
  const { specialties, services, info } = useHospital();

  return (
    <>
      <SEOHead
        title="Medical Specialities & Services"
        description="Specialties at Sridhar Multi Speciality Hospital, Santosh Nagar, including Orthopedics, Gynecology, and general clinical consultation."
        canonicalPath="/specialities"
      />
      <main id="main-content" className="py-12 sm:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Header */}
          <SectionHeading
            badge="Clinical Expertise"
            title="Hospital Specialities & Clinical Departments"
            subtitle="Clinical disciplines identified in preliminary research for Sridhar Multi Speciality Hospital in Santosh Nagar."
          />

          {/* Specialties Grid */}
          <div>
            <div className="flex items-center justify-between mb-6 pb-2 border-b border-slate-200">
              <h3 className="text-xl font-bold font-heading text-slate-900">
                Core Medical Specialities
              </h3>
              <span className="text-xs text-slate-500 font-medium">
                Orthopedics & Gynecology Focus
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {specialties.map((specialty) => (
                <SpecialtyCard key={specialty.id} specialty={specialty} />
              ))}
            </div>
          </div>

          {/* More Specialties Placeholder Card */}
          <div className="bg-white rounded-3xl border border-dashed border-teal-300 p-8 sm:p-10 text-center space-y-4 shadow-sm">
            <div className="w-14 h-14 rounded-2xl bg-teal-50 text-brand-700 flex items-center justify-center mx-auto">
              <Plus className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold font-heading text-slate-900">
              Additional Hospital Specialities
            </h3>
            <p className="text-slate-600 text-sm max-w-xl mx-auto leading-relaxed">
              Additional specialty information, sub-specialty clinics, surgical procedures, and departmental infrastructure are to be confirmed by the hospital upon proposal review.
            </p>
            <div className="pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200">
                <ShieldAlert className="w-3.5 h-3.5" />
                Additional specialty information to be confirmed by the hospital
              </span>
            </div>
          </div>

          {/* Services Section */}
          <div id="services" className="scroll-mt-24">
            <div className="flex items-center justify-between mb-6 pb-2 border-b border-slate-200">
              <div>
                <h3 className="text-xl font-bold font-heading text-slate-900">
                  Hospital Services & Facilities
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  General healthcare infrastructure architecture
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          </div>

          {/* Bottom Banner */}
          <div className="bg-brand-900 text-white rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="space-y-2 text-center md:text-left">
              <h3 className="text-2xl font-bold font-heading">
                Need to consult a specialist doctor?
              </h3>
              <p className="text-teal-100/80 text-sm max-w-lg">
                Submit an appointment request or contact our Santosh Nagar hospital front desk directly.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link to="/appointment">
                <Button
                  variant="primary"
                  size="md"
                  className="bg-white hover:bg-slate-100 text-brand-900 font-bold border-white"
                  leftIcon={<Calendar className="w-4 h-4 text-brand-700" />}
                >
                  Book Appointment
                </Button>
              </Link>
              <a href={`tel:${info.phoneRaw}`}>
                <Button
                  variant="secondary"
                  size="md"
                  className="bg-transparent hover:bg-white/10 text-white border-white/40"
                  leftIcon={<Phone className="w-4 h-4 text-teal-300" />}
                >
                  Call {info.phone}
                </Button>
              </a>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};
