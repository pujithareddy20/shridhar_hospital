import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Phone, ShieldAlert, Award, Clock } from 'lucide-react';
import { Doctor } from '../../types';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';

interface DoctorCardProps {
  doctor: Doctor;
  onBookClick?: (doctorName: string) => void;
}

const fallbackDoctorImage = 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80';

export const DoctorCard: React.FC<DoctorCardProps> = ({ doctor, onBookClick }) => {
  const initialImage = doctor.image || doctor.photo || fallbackDoctorImage;
  const [imgSrc, setImgSrc] = React.useState(initialImage);

  React.useEffect(() => {
    setImgSrc(doctor.image || doctor.photo || fallbackDoctorImage);
  }, [doctor.image, doctor.photo]);

  return (
    <div className="flex flex-col bg-white rounded-2xl border border-slate-200/90 shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden group">
      {/* Photo with demo overlay indicator */}
      <div className="relative h-64 sm:h-72 w-full bg-slate-100 overflow-hidden">
        <img
          src={imgSrc}
          alt={`Photo of ${doctor.name}`}
          onError={() => setImgSrc(fallbackDoctorImage)}
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-linear-to-t from-slate-950/80 via-transparent to-transparent opacity-80" />
        
        {/* Placeholder disclaimer tag */}
        <div className="absolute top-3 left-3">
          <Badge variant="demo" size="sm" icon={<ShieldAlert className="w-3.5 h-3.5" />}>
            Demo Placeholder Photo
          </Badge>
        </div>

        {/* Doctor Name on Image Overlay for mobile and desktop clarity */}
        <div className="absolute bottom-3 left-4 right-4 text-white">
          <h3 className="text-xl font-bold font-heading drop-shadow-xs">{doctor.name}</h3>
          <p className="text-teal-200 text-xs font-medium mt-0.5">
            {doctor.specialization}
          </p>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-3 text-sm">
          {/* Qualifications */}
          <div className="flex items-start gap-2.5 text-slate-700">
            <Award className="w-4 h-4 text-brand-700 shrink-0 mt-0.5" />
            <div>
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Qualification</span>
              <span className="text-slate-800 text-xs sm:text-sm italic">
                {doctor.qualification}
              </span>
            </div>
          </div>

          {/* Availability */}
          <div className="flex items-start gap-2.5 text-slate-700">
            <Clock className="w-4 h-4 text-brand-700 shrink-0 mt-0.5" />
            <div>
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Availability</span>
              <span className="text-slate-800 text-xs sm:text-sm">
                {doctor.availability}
              </span>
            </div>
          </div>

          {/* Brief Bio */}
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed pt-1 border-t border-slate-100">
            {doctor.description}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row gap-2">
          {onBookClick ? (
            <Button
              variant="primary"
              size="sm"
              className="flex-1"
              leftIcon={<Calendar className="w-4 h-4" />}
              onClick={() => onBookClick(doctor.name)}
            >
              Book Appointment
            </Button>
          ) : (
            <Link to={`/appointment?doctor=${encodeURIComponent(doctor.name)}`} className="flex-1">
              <Button variant="primary" size="sm" className="w-full" leftIcon={<Calendar className="w-4 h-4" />}>
                Book Appointment
              </Button>
            </Link>
          )}

          <a href="tel:09989444608" className="sm:shrink-0">
            <Button variant="secondary" size="sm" className="w-full" leftIcon={<Phone className="w-4 h-4 text-teal-700" />}>
              Call
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
};
