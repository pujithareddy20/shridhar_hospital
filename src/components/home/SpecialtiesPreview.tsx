import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { SectionHeading } from '../common/SectionHeading';
import { SpecialtyCard } from '../cards/SpecialtyCard';
import { Button } from '../common/Button';

export const SpecialtiesPreview: React.FC = () => {
  const { specialties } = useHospital();

  return (
    <section className="py-16 sm:py-20 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Clinical Care"
          title="Hospital Specialities"
          subtitle="Identified clinical departments delivering focused outpatient and multi-speciality consultations in Santosh Nagar."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {specialties.map((specialty) => (
            <SpecialtyCard key={specialty.id} specialty={specialty} />
          ))}
        </div>

        {/* Note on additional specialties */}
        <div className="mt-10 p-5 rounded-2xl bg-slate-50 border border-slate-200 text-center max-w-2xl mx-auto space-y-3">
          <p className="text-slate-600 text-xs sm:text-sm font-medium">
            Additional specialty information and diagnostic equipment list to be confirmed by the hospital.
          </p>
          <Link to="/specialities">
            <Button variant="outline" size="sm" rightIcon={<ChevronRight className="w-4 h-4" />}>
              Explore All Specialities & Services
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
