import React from 'react';
import { Clock, MapPin, Stethoscope, Heart, Award, ShieldCheck, CheckCircle } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { SectionHeading } from '../common/SectionHeading';

export const WhyChooseUs: React.FC = () => {
  const { homepageContent } = useHospital();
  const cards = homepageContent.whyChooseUsCards || [];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Clock':
        return <Clock className="w-6 h-6 text-brand-700" />;
      case 'MapPin':
        return <MapPin className="w-6 h-6 text-sky-600" />;
      case 'Stethoscope':
        return <Stethoscope className="w-6 h-6 text-teal-600" />;
      case 'Heart':
        return <Heart className="w-6 h-6 text-rose-600" />;
      case 'Award':
        return <Award className="w-6 h-6 text-indigo-600" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-emerald-600" />;
      default:
        return <CheckCircle className="w-6 h-6 text-brand-700" />;
    }
  };

  return (
    <section className="py-16 sm:py-20 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Why Choose Us"
          title="Committed to Quality Healthcare"
          subtitle="Key hospital highlights and verified patient access points in Santosh Nagar, Hyderabad."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {cards.map((item) => (
            <div
              key={item.id}
              className="p-6 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:shadow-card transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center mb-4 shadow-xs">
                  {getIcon(item.icon)}
                </div>
                <h3 className="text-lg font-bold font-heading text-slate-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
