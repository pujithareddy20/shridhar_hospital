import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Calendar,
  Phone,
  MessageCircle,
  Navigation,
  Clock,
  MapPin,
  Star,
  ShieldAlert,
} from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { Button } from '../common/Button';

export const Hero: React.FC = () => {
  const { info, homepageContent } = useHospital();

  const whatsappMsg = encodeURIComponent(
    `Hello Sridhar Multi Speciality Hospital, I would like to enquire about consultation / appointment.`
  );

  return (
    <section className="relative overflow-hidden bg-linear-to-b from-teal-50/60 via-slate-50 to-white py-12 sm:py-16 lg:py-20 border-b border-slate-200/80">
      {/* Background Subtle Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#0d9488_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Headlines & Call to Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-6 sm:space-y-7"
          >
            {/* Top Badges */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-teal-100/80 text-teal-900 border border-teal-200">
                <MapPin className="w-3.5 h-3.5 text-teal-700" />
                Santosh Nagar, Hyderabad
              </span>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-100/80 text-sky-900 border border-sky-200">
                <Clock className="w-3.5 h-3.5 text-sky-700" />
                24×7 Listed Facility
              </span>

              <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-900 border border-amber-200">
                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                <span className="font-bold">{info.googleRating}</span>
                <span className="text-slate-500">({info.googleReviewCount} reviews)</span>
              </div>
            </div>

            {/* Dynamic Headline from CMS */}
            <div className="space-y-3">
              <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-brand-700 block">
                {info.name}
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5.5xl font-extrabold font-heading text-slate-900 leading-[1.15] tracking-tight">
                {homepageContent.heroTitle || info.heroHeadline}
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl pt-1">
                {homepageContent.heroSubtitle || info.heroSubheadline}
              </p>
            </div>

            {/* 4 Action CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row flex-wrap gap-3">
              <Link to={homepageContent.heroCtaPrimaryUrl || '/appointment'} className="w-full sm:w-auto">
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg"
                  leftIcon={<Calendar className="w-5 h-5" />}
                >
                  {homepageContent.heroCtaPrimaryLabel || 'Book Appointment'}
                </Button>
              </Link>

              <a href={`tel:${info.phoneRaw}`} className="w-full sm:w-auto">
                <Button
                  variant="secondary"
                  size="lg"
                  className="w-full sm:w-auto"
                  leftIcon={<Phone className="w-4 h-4 text-teal-700" />}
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
                  variant="secondary"
                  size="lg"
                  className="w-full sm:w-auto hover:text-emerald-700"
                  leftIcon={<MessageCircle className="w-5 h-5 text-emerald-600" />}
                >
                  WhatsApp
                </Button>
              </a>

              <a
                href={info.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                <Button
                  variant="ghost"
                  size="lg"
                  className="w-full sm:w-auto text-slate-600 hover:text-brand-700"
                  leftIcon={<Navigation className="w-5 h-5 text-sky-600" />}
                >
                  Get Directions
                </Button>
              </a>
            </div>

            {/* Address Landmark Bar */}
            <div className="pt-3 border-t border-slate-200/80 flex items-center gap-2 text-xs text-slate-500">
              <MapPin className="w-4 h-4 text-teal-600 shrink-0" />
              <span>
                <strong>Landmark:</strong> Opposite Bata Show Room, Maruthi Nagar Main Rd, Santosh Nagar.
              </span>
            </div>
          </motion.div>

          {/* Right Column: Dynamic Visual from CMS */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-100 aspect-4/3 sm:aspect-5/4">
                <img
                  src={homepageContent.heroImage || 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=80'}
                  alt="Sridhar Multi Speciality Hospital Hero preview"
                  className="w-full h-full object-cover"
                  loading="eager"
                  fetchPriority="high"
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-950/60 via-transparent to-transparent" />

                {info.showDemoNotice && (
                  <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-md text-amber-300 text-xs px-3 py-1.5 rounded-full border border-slate-700 flex items-center gap-1.5 shadow-md">
                    <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
                    <span>Demo Concept Image</span>
                  </div>
                )}

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="text-xs font-semibold uppercase tracking-wider text-teal-300">
                    {info.name}
                  </p>
                  <p className="text-sm font-medium drop-shadow-sm">
                    Santosh Nagar Main Road, Hyderabad
                  </p>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute -top-4 -right-4 sm:-right-6 bg-white py-2.5 px-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-2.5">
                <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                <div>
                  <span className="text-xs font-bold text-slate-900 block">Open 24 Hours</span>
                  <span className="text-[10px] text-slate-500">Listed availability</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
