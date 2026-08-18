import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ChevronRight, MapPin, Phone, ShieldCheck, ShieldAlert } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { Button } from '../common/Button';

export const AboutPreview: React.FC = () => {
  const { info, homepageContent } = useHospital();

  return (
    <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: About Details */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-teal-100 text-teal-800 border border-teal-200">
              About The Hospital
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-heading text-slate-900 leading-tight">
              {homepageContent.aboutHeading || `About ${info.name}`}
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed whitespace-pre-line">
              {homepageContent.aboutDescription}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              <div className="flex items-start gap-2.5 text-sm text-slate-700">
                <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                <span>Multi-speciality consultation setup</span>
              </div>
              <div className="flex items-start gap-2.5 text-sm text-slate-700">
                <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                <span>Orthopedics & Gynecology focus</span>
              </div>
              <div className="flex items-start gap-2.5 text-sm text-slate-700">
                <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                <span>Convenient Santosh Nagar location</span>
              </div>
              <div className="flex items-start gap-2.5 text-sm text-slate-700">
                <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                <span>Open 24 hours (Listed availability)</span>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap gap-4">
              <Link to="/about">
                <Button variant="primary" size="md" rightIcon={<ChevronRight className="w-4 h-4" />}>
                  Learn More About Us
                </Button>
              </Link>
              <a href={`tel:${info.phoneRaw}`}>
                <Button variant="secondary" size="md" leftIcon={<Phone className="w-4 h-4 text-teal-700" />}>
                  Contact Hospital
                </Button>
              </a>
            </div>
          </div>

          {/* Right: Dynamic Snapshot Photo */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative rounded-3xl overflow-hidden shadow-card aspect-4/3 bg-slate-100 border border-slate-200">
              <img
                src={homepageContent.aboutImage || 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=800&q=80'}
                alt="Hospital preview clinical setup"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              {info.showDemoNotice && (
                <div className="absolute top-3 left-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-900/80 text-amber-300 backdrop-blur-xs">
                    <ShieldAlert className="w-3.5 h-3.5" />
                    Concept Visual
                  </span>
                </div>
              )}
            </div>

            <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex items-center justify-between text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-teal-700 shrink-0" />
                <span>Opposite Bata Showroom, Santosh Nagar</span>
              </div>
              <span className="font-semibold text-teal-800">24×7 Listed</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
