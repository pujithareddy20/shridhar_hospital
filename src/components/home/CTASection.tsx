import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Calendar, MessageCircle, MapPin } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { Button } from '../common/Button';

export const CTASection: React.FC = () => {
  const { info, homepageContent } = useHospital();

  const whatsappMsg = encodeURIComponent(
    `Hello Sridhar Multi Speciality Hospital, I would like to enquire about consultation / appointment.`
  );

  return (
    <section className="py-16 sm:py-20 bg-linear-to-br from-brand-900 via-teal-900 to-slate-950 text-white relative overflow-hidden">
      {/* Decorative pulse glow */}
      <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 rounded-full bg-teal-500/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-96 h-96 rounded-full bg-sky-500/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-semibold uppercase tracking-wider border border-teal-500/30">
          <MapPin className="w-3.5 h-3.5 text-teal-400" />
          Santosh Nagar, Hyderabad
        </span>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading text-white tracking-tight max-w-3xl mx-auto">
          {homepageContent.ctaHeading || 'Need Medical Care or Looking for an Appointment?'}
        </h2>

        <p className="text-teal-100/80 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          {homepageContent.ctaDescription ||
            `Contact our front desk directly at ${info.phone} or send an appointment request online. Our staff is ready to assist you.`}
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3.5 max-w-xl mx-auto">
          <Link to={homepageContent.ctaButtonUrl || '/appointment'} className="w-full sm:w-auto flex-1">
            <Button
              variant="primary"
              size="lg"
              className="w-full bg-white hover:bg-slate-100 text-brand-900 font-bold border-white shadow-lg"
              leftIcon={<Calendar className="w-5 h-5 text-brand-700" />}
            >
              {homepageContent.ctaButtonLabel || 'Request Appointment'}
            </Button>
          </Link>

          <a href={`tel:${info.phoneRaw}`} className="w-full sm:w-auto flex-1">
            <Button
              variant="secondary"
              size="lg"
              className="w-full bg-transparent hover:bg-white/10 text-white border-white/40 shadow-sm"
              leftIcon={<Phone className="w-5 h-5 text-teal-300" />}
            >
              Call {info.phone}
            </Button>
          </a>

          <a
            href={`https://wa.me/${info.whatsappRaw}?text=${whatsappMsg}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto"
          >
            <Button
              variant="accent"
              size="lg"
              className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 border-emerald-600"
              leftIcon={<MessageCircle className="w-5 h-5" />}
            >
              WhatsApp
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};
