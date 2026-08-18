import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, Navigation, Calendar } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';

export const MobileActionBar: React.FC = () => {
  const { info } = useHospital();

  const whatsappMessage = encodeURIComponent(
    `Hello Sridhar Multi Speciality Hospital, I would like to enquire about consultation / appointment.`
  );

  return (
    <div
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2 shadow-2xl safe-bottom"
      role="region"
      aria-label="Quick Hospital Contact Actions"
    >
      <div className="grid grid-cols-4 gap-1.5 max-w-md mx-auto">
        {/* 1. Call */}
        <a
          href={`tel:${info.phoneRaw}`}
          className="flex flex-col items-center justify-center py-1.5 px-1 rounded-xl bg-slate-50 hover:bg-teal-50 active:bg-teal-100 text-teal-800 transition-colors"
          aria-label={`Call hospital at ${info.phone}`}
        >
          <Phone className="w-5 h-5 text-teal-700 mb-0.5" />
          <span className="text-[11px] font-semibold tracking-tight">Call</span>
        </a>

        {/* 2. WhatsApp */}
        <a
          href={`https://wa.me/${info.whatsappRaw}?text=${whatsappMessage}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-1.5 px-1 rounded-xl bg-slate-50 hover:bg-emerald-50 active:bg-emerald-100 text-emerald-800 transition-colors"
          aria-label="Message hospital on WhatsApp"
        >
          <MessageCircle className="w-5 h-5 text-emerald-600 mb-0.5" />
          <span className="text-[11px] font-semibold tracking-tight">WhatsApp</span>
        </a>

        {/* 3. Directions */}
        <a
          href={info.googleMapsDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-1.5 px-1 rounded-xl bg-slate-50 hover:bg-sky-50 active:bg-sky-100 text-sky-800 transition-colors"
          aria-label="Get directions to hospital"
        >
          <Navigation className="w-5 h-5 text-sky-600 mb-0.5" />
          <span className="text-[11px] font-semibold tracking-tight">Directions</span>
        </a>

        {/* 4. Book Appointment */}
        <Link
          to="/appointment"
          className="flex flex-col items-center justify-center py-1.5 px-1 rounded-xl bg-brand-700 active:bg-brand-800 text-white shadow-sm transition-colors"
          aria-label="Book doctor appointment"
        >
          <Calendar className="w-5 h-5 text-teal-100 mb-0.5" />
          <span className="text-[11px] font-semibold tracking-tight">Book</span>
        </Link>
      </div>
    </div>
  );
};
