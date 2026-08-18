import React from 'react';
import { Clock, Stethoscope, HeartHandshake, MapPin } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';

export const QuickInfo: React.FC = () => {
  const { info } = useHospital();

  const cards = [
    {
      icon: <Clock className="w-6 h-6 text-brand-700" />,
      title: '24×7 Listed Availability',
      desc: 'Hospital is publicly listed as open 24 hours. (Subject to hospital confirmation).',
      bg: 'bg-teal-50/60',
      border: 'border-teal-100',
    },
    {
      icon: <Stethoscope className="w-6 h-6 text-sky-600" />,
      title: 'Multi-Speciality Care',
      desc: 'Focused care across Orthopedics, Gynecology, and General Medicine.',
      bg: 'bg-sky-50/60',
      border: 'border-sky-100',
    },
    {
      icon: <HeartHandshake className="w-6 h-6 text-rose-600" />,
      title: 'Patient-Focused Care',
      desc: 'Compassionate medical assistance for individuals and families in the community.',
      bg: 'bg-rose-50/60',
      border: 'border-rose-100',
    },
    {
      icon: <MapPin className="w-6 h-6 text-amber-600" />,
      title: 'Santosh Nagar Location',
      desc: 'Conveniently situated on Maruthi Nagar Main Rd opposite Bata Showroom.',
      bg: 'bg-amber-50/60',
      border: 'border-amber-100',
    },
  ];

  return (
    <section className="py-12 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-2xl border ${card.border} ${card.bg} transition-all duration-200 hover:shadow-md flex flex-col justify-between`}
            >
              <div className="w-12 h-12 rounded-xl bg-white shadow-xs flex items-center justify-center mb-4">
                {card.icon}
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold font-heading text-slate-900 mb-1">
                  {card.title}
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  {card.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
