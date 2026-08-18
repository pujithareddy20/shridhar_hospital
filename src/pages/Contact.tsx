import React from 'react';
import { SEOHead } from '../components/layout/SEOHead';
import { SectionHeading } from '../components/common/SectionHeading';
import { ContactForm } from '../components/forms/ContactForm';
import { useHospital } from '../context/HospitalContext';
import { Phone, MapPin, Clock, Mail, MessageCircle, Navigation, ExternalLink } from 'lucide-react';
import { Button } from '../components/common/Button';

export const Contact: React.FC = () => {
  const { info } = useHospital();

  const whatsappMsg = encodeURIComponent(
    `Hello Sridhar Multi Speciality Hospital, I would like to enquire about consultation / appointment.`
  );

  return (
    <>
      <SEOHead
        title="Contact Us & Helpline"
        description="Contact Sridhar Multi Speciality Hospital in Santosh Nagar, Hyderabad. Call 099894 44608 or visit us opposite Bata Showroom."
        canonicalPath="/contact"
      />
      <main id="main-content" className="py-12 sm:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header */}
          <SectionHeading
            badge="Hospital Contact"
            title="Get in Touch with Sridhar Hospital"
            subtitle="Our front desk team in Santosh Nagar is ready to assist you with medical appointments, doctor schedules, and directions."
          />

          {/* Quick Contact Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
            <a href={`tel:${info.phoneRaw}`} className="block">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all text-center space-y-2 group">
                <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                  <Phone className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-slate-900 text-base">Call Hospital</h3>
                <p className="text-xs text-slate-500 font-medium">{info.phone}</p>
              </div>
            </a>

            <a
              href={`https://wa.me/${info.whatsappRaw}?text=${whatsappMsg}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all text-center space-y-2 group">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-slate-900 text-base">WhatsApp</h3>
                <p className="text-xs text-slate-500 font-medium">Chat with reception</p>
              </div>
            </a>

            <a
              href={info.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all text-center space-y-2 group">
                <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                  <Navigation className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-slate-900 text-base">GPS Directions</h3>
                <p className="text-xs text-slate-500 font-medium">Navigate on Maps</p>
              </div>
            </a>
          </div>

          {/* Form & Hospital Details Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: Contact Enquiry Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>

            {/* Right: Full Details Card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-card">
                <h3 className="text-xl font-bold font-heading text-slate-900 border-b border-slate-100 pb-4">
                  Hospital Information
                </h3>

                <div className="space-y-4 text-sm">
                  {/* Address */}
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-brand-700 shrink-0 mt-1" />
                    <div>
                      <span className="font-bold text-slate-900 block">Hospital Address:</span>
                      <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-0.5">
                        {info.address}
                      </p>
                      <span className="text-xs text-teal-700 font-semibold mt-1 block">
                        Landmark: Opposite Bata Show Room
                      </span>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-brand-700 shrink-0 mt-1" />
                    <div>
                      <span className="font-bold text-slate-900 block">Helpline / Front Desk:</span>
                      <a href={`tel:${info.phoneRaw}`} className="text-brand-700 font-semibold hover:underline text-sm">
                        {info.phone}
                      </a>
                    </div>
                  </div>

                  {/* Timings */}
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-brand-700 shrink-0 mt-1" />
                    <div>
                      <span className="font-bold text-slate-900 block">Availability:</span>
                      <p className="text-slate-700 font-medium text-xs sm:text-sm">
                        Open 24 Hours / 24×7
                      </p>
                      <span className="text-slate-400 text-xs block mt-0.5">
                        (Listed listing — subject to hospital confirmation)
                      </span>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-brand-700 shrink-0 mt-1" />
                    <div>
                      <span className="font-bold text-slate-900 block">Email:</span>
                      <span className="text-slate-600 text-xs sm:text-sm">{info.email}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex gap-2">
                  <a
                    href={info.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full"
                  >
                    <Button variant="outline" size="sm" className="w-full" rightIcon={<ExternalLink className="w-4 h-4" />}>
                      Open in Google Maps
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};
