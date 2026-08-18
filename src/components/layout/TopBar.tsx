import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Clock, MapPin, Shield } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';

export const TopBar: React.FC = () => {
  const { info } = useHospital();

  return (
    <div className="bg-slate-900 text-slate-200 text-xs py-2 px-4 border-b border-slate-800">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Left: Phone & 24x7 listing */}
        <div className="flex items-center flex-wrap gap-4 sm:gap-6">
          <a
            href={`tel:${info.phoneRaw}`}
            className="flex items-center gap-1.5 hover:text-teal-300 transition-colors font-medium"
            aria-label={`Call hospital at ${info.phone}`}
          >
            <Phone className="w-3.5 h-3.5 text-teal-400" />
            <span>{info.phone}</span>
          </a>

          <div className="hidden xs:flex items-center gap-1.5 text-slate-300">
            <Clock className="w-3.5 h-3.5 text-teal-400 shrink-0" />
            <span>Open 24 Hours / 24×7 <span className="text-slate-400 text-[10px]">(Listed)</span></span>
          </div>

          <div className="hidden md:flex items-center gap-1.5 text-slate-300">
            <MapPin className="w-3.5 h-3.5 text-teal-400 shrink-0" />
            <span>Santosh Nagar, Hyderabad</span>
          </div>
        </div>

        {/* Right: Demo tag & Admin shortcut */}
        <div className="flex items-center gap-3 ml-auto">
          <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[11px] font-medium border border-amber-500/30">
            Demo Proposal
          </span>
          <Link
            to="/admin"
            className="flex items-center gap-1 text-slate-400 hover:text-teal-300 text-[11px] font-medium transition-colors"
          >
            <Shield className="w-3 h-3" />
            <span>Admin Portal</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
