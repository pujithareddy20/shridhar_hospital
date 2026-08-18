import React from 'react';
import { SEOHead } from '../components/layout/SEOHead';
import { SectionHeading } from '../components/common/SectionHeading';
import { useHospital } from '../context/HospitalContext';
import {
  MapPin,
  Phone,
  MessageCircle,
  Navigation,
  Clock,
  Car,
  ExternalLink,
  ShieldAlert,
} from 'lucide-react';
import { Button } from '../components/common/Button';

export const Location: React.FC = () => {
  const { info } = useHospital();

  const whatsappMsg = encodeURIComponent(
    `Hello Sridhar Multi Speciality Hospital, I need directions to the hospital.`
  );

  return (
    <>
      <SEOHead
        title="Location & Directions"
        description="Find directions to Sridhar Multi Speciality Hospital located opposite Bata Showroom on Maruthi Nagar Main Road, Santosh Nagar, Hyderabad."
        canonicalPath="/location"
      />
      <main id="main-content" className="py-12 sm:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            badge="Hospital Location"
            title="Location & Directions"
            subtitle="Easy access situated on Maruthi Nagar Main Road opposite the Bata Showroom in Santosh Nagar, Hyderabad."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: Location Card details */}
            <div className="lg:col-span-6 space-y-6">
              <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-card">
                <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                  <div className="w-12 h-12 rounded-2xl bg-teal-50 text-brand-700 flex items-center justify-center font-bold">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-slate-900 font-heading">
                      {info.name}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">Santosh Nagar, Hyderabad</p>
                  </div>
                </div>

                <div className="space-y-4 text-sm">
                  {/* Address */}
                  <div className="space-y-1">
                    <span className="font-bold text-slate-900 block text-xs uppercase tracking-wider text-slate-400">
                      Full Address
                    </span>
                    <p className="text-slate-700 font-medium leading-relaxed">
                      {info.address}
                    </p>
                  </div>

                  {/* Landmark */}
                  <div className="p-3.5 rounded-2xl bg-teal-50 border border-teal-200/80 flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                    <div className="text-xs sm:text-sm text-teal-950">
                      <strong>Nearby Landmark:</strong> Opposite Bata Show Room on Maruthi Nagar Main Road.
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                    <span className="text-xs text-slate-500 font-medium">Hospital Phone</span>
                    <a href={`tel:${info.phoneRaw}`} className="font-bold text-brand-700 hover:underline">
                      {info.phone}
                    </a>
                  </div>

                  {/* Timings */}
                  <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                    <span className="text-xs text-slate-500 font-medium">Timings</span>
                    <div className="text-right">
                      <span className="font-semibold text-slate-800 text-xs sm:text-sm block">Open 24 Hours / 24×7</span>
                      <span className="text-[10px] text-slate-400 block">(Listed availability)</span>
                    </div>
                  </div>

                  {/* Parking */}
                  <div className="flex items-start gap-2.5 pt-2 border-t border-slate-100 text-xs text-slate-600">
                    <Car className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                    <span>Parking information to be confirmed by the hospital.</span>
                  </div>
                </div>

                {/* 3 Main Action Buttons */}
                <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <a
                    href={info.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full"
                  >
                    <Button
                      variant="primary"
                      size="sm"
                      className="w-full"
                      leftIcon={<Navigation className="w-4 h-4" />}
                    >
                      Directions
                    </Button>
                  </a>

                  <a href={`tel:${info.phoneRaw}`} className="w-full">
                    <Button
                      variant="secondary"
                      size="sm"
                      className="w-full"
                      leftIcon={<Phone className="w-4 h-4 text-teal-700" />}
                    >
                      Call Now
                    </Button>
                  </a>

                  <a
                    href={`https://wa.me/${info.whatsappRaw}?text=${whatsappMsg}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full"
                  >
                    <Button
                      variant="accent"
                      size="sm"
                      className="w-full bg-emerald-600 hover:bg-emerald-700 border-emerald-600"
                      leftIcon={<MessageCircle className="w-4 h-4" />}
                    >
                      WhatsApp
                    </Button>
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Map Visual Box */}
            <div className="lg:col-span-6 space-y-4">
              <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-card p-2 sm:p-3">
                <div className="relative rounded-2xl overflow-hidden aspect-4/3 bg-slate-100 flex items-center justify-center">
                  <iframe
                    title="Sridhar Multi Speciality Hospital Location Map"
                    src="https://maps.google.com/maps?q=Sridhar+Multi+Speciality+Hospital+Maruthi+Nagar+Main+Rd+Santosh+Nagar+Hyderabad&t=&z=16&ie=UTF8&iwloc=&output=embed"
                    className="w-full h-full border-0"
                    loading="lazy"
                    allowFullScreen
                  />
                </div>

                <div className="p-4 flex items-center justify-between gap-3 text-xs text-slate-600">
                  <span>GPS: Santosh Nagar, Hyderabad 500059</span>
                  <a
                    href={info.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-brand-700 hover:underline inline-flex items-center gap-1"
                  >
                    <span>Open Full Google Map</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Transit & Landmark note */}
              <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 text-amber-950 text-xs flex items-center gap-2.5">
                <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0" />
                <span>
                  Located on the main road opposite Bata Showroom for easy landmark reference when traveling by auto, bus, or cab.
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};
