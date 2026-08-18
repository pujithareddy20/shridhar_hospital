import React from 'react';
import { Link } from 'react-router-dom';
import {
  Phone,
  MapPin,
  Clock,
  Mail,
  PlusCircle,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';

export const Footer: React.FC = () => {
  const { info } = useHospital();

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Medical Specialities', path: '/specialities' },
    { name: 'Doctor Profiles', path: '/doctors' },
    { name: 'Request Appointment', path: '/appointment' },
    { name: 'Hospital Gallery', path: '/gallery' },
    { name: 'Patient Reviews', path: '/reviews' },
    { name: 'FAQs', path: '/faq' },
    { name: 'Find Hospital Location', path: '/location' },
    { name: 'Contact Us', path: '/contact' },
  ];

  const specialties = [
    { name: 'Orthopedics', path: '/specialities' },
    { name: 'Gynecology', path: '/specialities' },
    { name: 'General Medicine & OPD', path: '/specialities' },
    { name: 'More Specialties (To be confirmed)', path: '/specialities' },
  ];

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-28 md:pb-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-12 border-b border-slate-800">
          {/* Col 1: Hospital Overview */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-700 text-white flex items-center justify-center shadow-md">
                <PlusCircle className="w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-lg text-white leading-tight">
                  SRIDHAR
                </span>
                <span className="text-[10px] font-semibold text-teal-400 tracking-wider uppercase">
                  Multi Speciality Hospital
                </span>
              </div>
            </Link>

            <p className="text-slate-400 text-sm leading-relaxed">
              Dedicated to compassionate, multi-speciality patient care in Santosh Nagar, Hyderabad. 
              Offering Orthopedics, Gynecology, and round-the-clock medical assistance.
            </p>

            <div className="pt-2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700 text-xs text-teal-300">
                <ShieldCheck className="w-4 h-4 text-teal-400 shrink-0" />
                <span>Google Rating: 3.9 / 5 (49 Reviews)</span>
              </div>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-white font-heading font-semibold text-base mb-4 tracking-wide uppercase text-xs">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.slice(0, 6).map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="flex items-center gap-2 hover:text-teal-400 transition-colors"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Specialties */}
          <div>
            <h4 className="text-white font-heading font-semibold text-base mb-4 tracking-wide uppercase text-xs">
              Identified Care
            </h4>
            <ul className="space-y-2.5 text-sm">
              {specialties.map((spec, idx) => (
                <li key={idx}>
                  <Link
                    to={spec.path}
                    className="flex items-center gap-2 hover:text-teal-400 transition-colors"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                    <span>{spec.name}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6 pt-4 border-t border-slate-800">
              <Link
                to="/admin"
                className="text-xs text-slate-500 hover:text-slate-300 transition-colors flex items-center gap-1.5"
              >
                <span>Staff & Admin Access</span>
                <ExternalLink className="w-3 h-3" />
              </Link>
            </div>
          </div>

          {/* Col 4: Contact & Hospital Address */}
          <div className="space-y-3.5 text-sm">
            <h4 className="text-white font-heading font-semibold text-base mb-4 tracking-wide uppercase text-xs">
              Hospital Address & Contact
            </h4>

            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-1" />
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                {info.address}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-teal-400 shrink-0" />
              <a
                href={`tel:${info.phoneRaw}`}
                className="text-white hover:text-teal-300 transition-colors font-medium text-sm"
              >
                {info.phone}
              </a>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm text-slate-400">
                <span className="text-slate-200 font-medium">Open 24 Hours / 24×7</span>
                <span className="block text-[11px] text-slate-500 mt-0.5">
                  (Listed timing — subject to hospital confirmation)
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-teal-400 shrink-0" />
              <span className="text-slate-400 text-xs sm:text-sm">{info.email}</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar & Demo Notice */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Sridhar Multi Speciality Hospital. All rights reserved.</p>

          {info.showDemoNotice && (
            <div className="px-3.5 py-1.5 rounded-full bg-slate-800/90 border border-slate-700 text-amber-300 text-center font-medium">
              ⚠️ {info.demoNotice}
            </div>
          )}

          <div className="flex items-center gap-4">
            <Link to="/faq" className="hover:text-slate-300 transition-colors">
              Patient FAQ
            </Link>
            <span>•</span>
            <Link to="/location" className="hover:text-slate-300 transition-colors">
              Directions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
