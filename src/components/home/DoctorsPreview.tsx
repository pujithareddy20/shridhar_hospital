import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ShieldAlert } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { SectionHeading } from '../common/SectionHeading';
import { DoctorCard } from '../cards/DoctorCard';
import { Button } from '../common/Button';

export const DoctorsPreview: React.FC = () => {
  const { doctors } = useHospital();

  return (
    <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Medical Team"
          title="Practicing Doctors"
          subtitle="Doctors identified in preliminary research. Detailed qualification credentials and OPD consultation schedules to be confirmed by the hospital."
        />

        {/* Doctor Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {doctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>

        {/* Clarification Box */}
        <div className="mt-12 p-4 sm:p-5 rounded-2xl bg-amber-50/70 border border-amber-200 text-amber-900 text-xs sm:text-sm text-center max-w-3xl mx-auto flex items-center justify-center gap-2.5">
          <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0" />
          <span>
            <strong>Note for Hospital Review:</strong> Doctor photographs, qualifications, and registration numbers shown in this concept are placeholders and will be updated with official hospital-provided credentials upon launch.
          </span>
        </div>

        <div className="mt-8 text-center">
          <Link to="/doctors">
            <Button variant="primary" size="md" rightIcon={<ChevronRight className="w-4 h-4" />}>
              View All Doctor Profiles
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
