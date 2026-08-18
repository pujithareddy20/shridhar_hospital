import React from 'react';
import { Loader2 } from 'lucide-react';

interface LoadingStateProps {
  message?: string;
  minHeight?: string;
}

export const LoadingState: React.FC<LoadingStateProps> = ({
  message = 'Loading hospital information...',
  minHeight = 'min-h-[260px]',
}) => {
  return (
    <div
      className={`flex flex-col items-center justify-center p-8 text-center ${minHeight}`}
      role="status"
      aria-live="polite"
    >
      <div className="relative flex items-center justify-center mb-3">
        <Loader2 className="w-10 h-10 animate-spin text-brand-700" />
      </div>
      <p className="text-slate-600 text-sm font-medium">{message}</p>
    </div>
  );
};
