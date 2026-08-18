import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { SEOHead } from '../components/layout/SEOHead';
import { SectionHeading } from '../components/common/SectionHeading';
import { AppointmentForm } from '../components/forms/AppointmentForm';
import { useHospital } from '../context/HospitalContext';
import { Phone, MessageCircle, Clock, MapPin, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/common/Button';

export const Appointment: React.FC = () => {
  const [searchParams] = useSearchParams();
  const defaultDepartment = searchParams.get('department') || 'Orthopedics';
  const defaultDoctor = searchParams.get('doctor') || undefined;
  const { info } = useHospital();

  const whatsappMsg = encodeURIComponent(
    `Hello Sridhar Multi Speciality Hospital, I would like to book a consultation.`
  );

  return (
    <>
      <SEOHead
        title="Book an Appointment"
        description="Request an outpatient medical appointment with doctors at Sridhar Multi Speciality Hospital, Santosh Nagar, Hyderabad."
        canonicalPath="/appointment"
      />
      <main id="main-content" className="py-12 sm:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header */}
          <SectionHeading
            badge="Online Booking Request"
            title="Request a Doctor Consultation"
            subtitle="Submit your appointment request below. Our hospital front desk will call you to confirm the doctor's consultation timing."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: Form */}
            <div className="lg:col-span-8">
              <AppointmentForm
                defaultDepartment={defaultDepartment}
                defaultDoctor={defaultDoctor}
              />
            </div>

            {/* Right: Hospital Direct Helpline & Notes */}
            <div className="lg:col-span-4 space-y-6">
              {/* Quick Call Card */}
              <div className="bg-brand-900 text-white rounded-3xl p-6 sm:p-8 space-y-5 shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                    <Phone className="w-6 h-6 text-teal-300" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg font-heading">Prefer to Call?</h3>
                    <p className="text-xs text-teal-200">Direct hospital helpline</p>
                  </div>
                </div>

                <p className="text-teal-100/90 text-sm leading-relaxed">
                  Call our Santosh Nagar hospital desk directly for urgent consultation queries or immediate scheduling.
                </p>

                <div className="pt-2">
                  <a href={`tel:${info.phoneRaw}`} className="block">
                    <Button
                      variant="primary"
                      size="md"
                      className="w-full bg-white hover:bg-slate-100 text-brand-900 font-bold border-white"
                      leftIcon={<Phone className="w-4 h-4 text-brand-700" />}
                    >
                      Call {info.phone}
                    </Button>
                  </a>
                </div>

                <div className="pt-2 border-t border-teal-800">
                  <a
                    href={`https://wa.me/${info.whatsappRaw}?text=${whatsappMsg}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <Button
                      variant="accent"
                      size="md"
                      className="w-full bg-emerald-600 hover:bg-emerald-700 border-emerald-600"
                      leftIcon={<MessageCircle className="w-4 h-4" />}
                    >
                      Chat on WhatsApp
                    </Button>
                  </a>
                </div>
              </div>

              {/* Consultation Guidelines */}
              <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 space-y-4 shadow-sm">
                <h3 className="font-bold text-slate-900 text-base font-heading">
                  Appointment Request Steps
                </h3>
                <ul className="space-y-3 text-xs sm:text-sm text-slate-600">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                    <span>Submit your contact details and preferred date.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                    <span>Hospital reception calls you to confirm doctor availability.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                    <span>Visit the clinic at Santosh Nagar opposite Bata Showroom.</span>
                  </li>
                </ul>

                <div className="pt-3 border-t border-slate-100 text-xs text-slate-500 space-y-2">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-teal-700 shrink-0" />
                    <span>Open 24 Hours / 24×7 Listed Facility</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-teal-700 shrink-0" />
                    <span>Santosh Nagar, Hyderabad - 500059</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};
