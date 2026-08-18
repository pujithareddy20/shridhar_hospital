import React from 'react';
import { HospitalService } from '../../types';
import { Badge } from '../common/Badge';
import { UserCheck, Clock, Bed, Activity, ShieldAlert } from 'lucide-react';

interface ServiceCardProps {
  service: HospitalService;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  const getIcon = () => {
    switch (service.iconName) {
      case 'UserCheck':
        return <UserCheck className="w-6 h-6 text-brand-700" />;
      case 'Clock':
        return <Clock className="w-6 h-6 text-brand-700" />;
      case 'Bed':
        return <Bed className="w-6 h-6 text-brand-700" />;
      default:
        return <Activity className="w-6 h-6 text-brand-700" />;
    }
  };

  return (
    <div className="flex flex-col justify-between bg-white rounded-xl border border-slate-200 p-5 sm:p-6 shadow-sm hover:shadow-card transition-all duration-200">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-lg bg-teal-50 flex items-center justify-center">
            {getIcon()}
          </div>
          <Badge variant="demo" size="sm" icon={<ShieldAlert className="w-3 h-3" />}>
            To be confirmed
          </Badge>
        </div>
        <h3 className="text-lg font-bold font-heading text-slate-900 mb-2">
          {service.title}
        </h3>
        <p className="text-slate-600 text-sm leading-relaxed">
          {service.description}
        </p>
      </div>
      <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-400 font-medium">
        Hospital services and departments to be confirmed.
      </div>
    </div>
  );
};
