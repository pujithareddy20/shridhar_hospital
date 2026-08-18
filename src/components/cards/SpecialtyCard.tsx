import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, Heart, Stethoscope, ChevronRight, CheckCircle2, ShieldAlert } from 'lucide-react';
import { Specialty } from '../../types';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';

interface SpecialtyCardProps {
  specialty: Specialty;
}

export const SpecialtyCard: React.FC<SpecialtyCardProps> = ({ specialty }) => {
  const getIcon = () => {
    switch (specialty.slug) {
      case 'orthopedics':
        return <Activity className="w-7 h-7 text-teal-700" />;
      case 'gynecology':
        return <Heart className="w-7 h-7 text-rose-600" />;
      default:
        return <Stethoscope className="w-7 h-7 text-sky-600" />;
    }
  };

  return (
    <div className="flex flex-col justify-between bg-white rounded-2xl border border-slate-200/90 p-6 shadow-card hover:shadow-card-hover transition-all duration-300 group">
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="w-14 h-14 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
            {getIcon()}
          </div>
          {specialty.isConfirmed ? (
            <Badge variant="verified" size="sm">
              Identified Specialty
            </Badge>
          ) : (
            <Badge variant="demo" size="sm" icon={<ShieldAlert className="w-3 h-3" />}>
              To be confirmed
            </Badge>
          )}
        </div>

        <h3 className="text-xl font-bold font-heading text-slate-900 group-hover:text-brand-700 transition-colors mb-2">
          {specialty.name}
        </h3>

        <p className="text-slate-600 text-sm leading-relaxed mb-4">
          {specialty.shortDescription}
        </p>

        {specialty.features && specialty.features.length > 0 && (
          <ul className="space-y-2 mb-6 pt-3 border-t border-slate-100 text-xs sm:text-sm text-slate-700">
            {specialty.features.map((feature, idx) => (
              <li key={idx} className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
        <Link to={`/appointment?department=${encodeURIComponent(specialty.name)}`} className="flex-1">
          <Button variant="primary" size="sm" className="w-full">
            Book Consultation
          </Button>
        </Link>
        <Link to={`/specialities/${specialty.slug}`} className="shrink-0" aria-label={`Learn more about ${specialty.name}`}>
          <Button variant="ghost" size="sm" rightIcon={<ChevronRight className="w-4 h-4" />}>
            Details
          </Button>
        </Link>
      </div>
    </div>
  );
};
