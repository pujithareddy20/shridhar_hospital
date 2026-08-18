import React from 'react';

export const DoctorSkeleton: React.FC = () => (
  <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-card animate-pulse space-y-4">
    <div className="h-56 bg-slate-200 rounded-xl w-full" />
    <div className="space-y-2">
      <div className="h-5 bg-slate-200 rounded-md w-3/4" />
      <div className="h-4 bg-slate-200 rounded-md w-1/2" />
    </div>
    <div className="space-y-1.5 pt-2">
      <div className="h-3 bg-slate-100 rounded w-full" />
      <div className="h-3 bg-slate-100 rounded w-5/6" />
    </div>
    <div className="h-9 bg-slate-200 rounded-xl w-full" />
  </div>
);

export const SpecialtySkeleton: React.FC = () => (
  <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-card animate-pulse space-y-4">
    <div className="w-12 h-12 bg-slate-200 rounded-xl" />
    <div className="h-6 bg-slate-200 rounded-md w-2/3" />
    <div className="space-y-2">
      <div className="h-3.5 bg-slate-100 rounded w-full" />
      <div className="h-3.5 bg-slate-100 rounded w-4/5" />
    </div>
    <div className="h-9 bg-slate-200 rounded-xl w-full pt-4" />
  </div>
);

export const GallerySkeleton: React.FC = () => (
  <div className="bg-slate-200 rounded-2xl aspect-4/3 animate-pulse" />
);

export const FAQSkeleton: React.FC = () => (
  <div className="bg-white rounded-2xl border border-slate-200 p-5 animate-pulse space-y-2">
    <div className="h-5 bg-slate-200 rounded w-4/5" />
  </div>
);

export const CardSkeletonGrid: React.FC<{ count?: number; type?: 'doctor' | 'specialty' | 'gallery' | 'faq' }> = ({
  count = 3,
  type = 'specialty',
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <React.Fragment key={i}>
          {type === 'doctor' && <DoctorSkeleton />}
          {type === 'specialty' && <SpecialtySkeleton />}
          {type === 'gallery' && <GallerySkeleton />}
          {type === 'faq' && <FAQSkeleton />}
        </React.Fragment>
      ))}
    </div>
  );
};
