import React, { ReactNode } from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: ReactNode;
  variant?: 'teal' | 'blue' | 'amber' | 'slate';
  className?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  icon,
  variant = 'teal',
  className = '',
}) => {
  const variantStyles = {
    teal: 'bg-teal-50/70 border-teal-100 text-teal-900',
    blue: 'bg-sky-50/70 border-sky-100 text-sky-900',
    amber: 'bg-amber-50/70 border-amber-100 text-amber-900',
    slate: 'bg-slate-50 border-slate-200 text-slate-900',
  };

  const iconBgStyles = {
    teal: 'bg-teal-100 text-teal-700',
    blue: 'bg-sky-100 text-sky-700',
    amber: 'bg-amber-100 text-amber-700',
    slate: 'bg-slate-200 text-slate-700',
  };

  return (
    <div
      className={`rounded-2xl border p-5 sm:p-6 shadow-sm flex items-start gap-4 transition-all duration-200 ${variantStyles[variant]} ${className}`}
    >
      <div className={`p-3 rounded-xl shrink-0 ${iconBgStyles[variant]}`}>
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs sm:text-sm font-medium text-slate-600 truncate">{title}</p>
        <h4 className="text-2xl sm:text-3xl font-bold font-heading mt-0.5">{value}</h4>
        {subtitle && <p className="text-xs text-slate-500 mt-1 leading-snug">{subtitle}</p>}
      </div>
    </div>
  );
};
