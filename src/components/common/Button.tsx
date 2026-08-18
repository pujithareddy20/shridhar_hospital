import React, { ButtonHTMLAttributes, ReactNode } from 'react';
import { Loader2 } from 'lucide-react';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'accent' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  children: ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  loading = false,
  leftIcon,
  rightIcon,
  children,
  className = '',
  disabled,
  ...props
}) => {
  const sizeClasses = {
    sm: 'px-3.5 py-1.5 text-xs sm:text-sm min-h-[38px] rounded-lg gap-1.5',
    md: 'px-5 py-2.5 text-sm sm:text-base min-h-[44px] rounded-lg gap-2',
    lg: 'px-6 py-3.5 text-base sm:text-lg min-h-[50px] rounded-xl gap-2.5 font-semibold',
  };

  const variantClasses = {
    primary:
      'bg-brand-700 hover:bg-brand-800 text-white shadow-sm hover:shadow active:bg-brand-900 border border-brand-700',
    secondary:
      'bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 shadow-sm active:bg-slate-100',
    outline:
      'bg-transparent hover:bg-brand-50 text-brand-700 border border-brand-600 active:bg-brand-100',
    accent:
      'bg-sky-600 hover:bg-sky-700 text-white shadow-sm active:bg-sky-800 border border-sky-600',
    danger:
      'bg-red-600 hover:bg-red-700 text-white shadow-sm active:bg-red-800 border border-red-600',
    ghost:
      'bg-transparent hover:bg-slate-100 text-slate-700 active:bg-slate-200 border-transparent',
  };

  return (
    <button
      className={`inline-flex items-center justify-center font-medium transition-all duration-150 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-600 ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <Loader2 className="w-4 h-4 animate-spin text-current" />
      ) : (
        leftIcon && <span className="shrink-0">{leftIcon}</span>
      )}
      <span>{children}</span>
      {!loading && rightIcon && <span className="shrink-0">{rightIcon}</span>}
    </button>
  );
};
