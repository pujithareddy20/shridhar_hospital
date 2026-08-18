import React from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../components/layout/SEOHead';
import { SectionHeading } from '../components/common/SectionHeading';
import { Button } from '../components/common/Button';
import { useHospital } from '../context/HospitalContext';
import {
  Heart,
  Target,
  Eye,
  MapPin,
  Clock,
  Phone,
  CheckCircle2,
  ShieldAlert,
} from 'lucide-react';

export const About: React.FC = () => {
  const { info } = useHospital();

  return (
    <>
      <SEOHead
        title="About Us"
        description="Learn about Sridhar Multi Speciality Hospital, located in Santosh Nagar, Hyderabad. Providing multi-speciality medical care and 24x7 support."
        canonicalPath="/about"
      />
      <main id="main-content" className="py-12 sm:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Hero Banner Header */}
          <SectionHeading
            badge="About The Hospital"
            title="About Sridhar Multi Speciality Hospital"
            subtitle="Providing accessible, compassionate, and patient-centered multi-speciality medical consultations in Santosh Nagar, Hyderabad."
          />

          {/* Section 1: Overview & Location context */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-10 shadow-card">
            <div className="lg:col-span-7 space-y-5">
              <h3 className="text-2xl font-bold font-heading text-slate-900">
                Serving the Santosh Nagar Community
              </h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Sridhar Multi Speciality Hospital is a dedicated general and multi-speciality healthcare facility located along Maruthi Nagar Main Road, directly opposite the Bata Showroom in New Santoshnagar, Hyderabad.
              </p>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                The hospital is established to provide timely clinical evaluations, specialized orthopedic and gynecological care, and general medical assistance for residents and families in South Hyderabad.
              </p>

              <div className="p-4 rounded-2xl bg-teal-50 border border-teal-100 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-700 shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm text-slate-700">
                  <strong className="text-slate-900 block">Hospital Address:</strong>
                  {info.address}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 relative rounded-2xl overflow-hidden shadow-lg aspect-4/3 bg-slate-100">
              <img
                src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=800&q=80"
                alt="Hospital clinical environment (Demo Concept Asset)"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute top-3 left-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-900/80 text-amber-300 backdrop-blur-xs">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  Demo Concept Asset
                </span>
              </div>
            </div>
          </div>

          {/* Section 2: Mission & Vision Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-card space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-teal-50 text-brand-700 flex items-center justify-center">
                <Target className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold font-heading text-slate-900">Our Mission</h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                To deliver patient-focused, trustworthy, and accessible multi-speciality medical care to individuals and families in Santosh Nagar with clinical dignity, empathy, and professional integrity.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-card space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-sky-50 text-sky-700 flex items-center justify-center">
                <Eye className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold font-heading text-slate-900">Our Vision</h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                To be the preferred neighborhood multi-speciality healthcare center in Santosh Nagar, known for reliable doctor consultations, prompt patient response, and compassionate clinical care.
              </p>
            </div>
          </div>

          {/* Section 3: Verified Facts vs To Be Confirmed Notice */}
          <div className="bg-amber-50/80 rounded-3xl border border-amber-200 p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <ShieldAlert className="w-6 h-6 text-amber-700 shrink-0" />
              <h3 className="text-lg font-bold font-heading text-amber-950">
                Hospital Profile & Verification Status
              </h3>
            </div>
            <p className="text-slate-700 text-xs sm:text-sm leading-relaxed">
              This concept website is prepared using verified public listing data. Detailed historical milestones, exact bed count, ICU facilities, insurance tie-ups, and specialized surgical equipment will be confirmed and added after hospital review.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-2 text-xs">
              <div className="bg-white p-3 rounded-xl border border-amber-200 flex items-center gap-2 text-slate-800 font-medium">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>Orthopedics & Gynecology Identified</span>
              </div>
              <div className="bg-white p-3 rounded-xl border border-amber-200 flex items-center gap-2 text-slate-800 font-medium">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>Open 24 Hours / 24×7 (Listed)</span>
              </div>
              <div className="bg-white p-3 rounded-xl border border-amber-200 flex items-center gap-2 text-slate-800 font-medium">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>3.9★ Google Rating (49 Reviews)</span>
              </div>
            </div>
          </div>

          {/* Call to action */}
          <div className="text-center pt-4 space-y-4">
            <h3 className="text-2xl font-bold text-slate-900 font-heading">
              Ready to consult with a doctor?
            </h3>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/appointment">
                <Button variant="primary" size="md">
                  Request an Appointment
                </Button>
              </Link>
              <a href={`tel:${info.phoneRaw}`}>
                <Button variant="secondary" size="md" leftIcon={<Phone className="w-4 h-4 text-teal-700" />}>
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
