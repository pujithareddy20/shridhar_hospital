import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ExternalLink, ShieldCheck, ChevronRight } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { SectionHeading } from '../common/SectionHeading';
import { Button } from '../common/Button';

export const ReviewsPreview: React.FC = () => {
  const { info } = useHospital();

  const ratingBars = [
    { stars: '5 Stars', percent: 60 },
    { stars: '4 Stars', percent: 20 },
    { stars: '3 Stars', percent: 10 },
    { stars: '2 Stars', percent: 5 },
    { stars: '1 Star', percent: 5 },
  ];

  return (
    <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Patient Feedback"
          title="Google Reviews Summary"
          subtitle="Publicly available review overview from patients and visitors in Santosh Nagar."
        />

        <div className="max-w-3xl mx-auto bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-card">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Rating Big Number */}
            <div className="md:col-span-5 text-center md:border-r md:border-slate-200 md:pr-6 space-y-3">
              <div className="text-5xl sm:text-6xl font-extrabold font-heading text-slate-900">
                {info.googleRating}
              </div>
              <div className="flex justify-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-6 h-6 ${
                      star <= 4 ? 'text-amber-400 fill-amber-400' : 'text-slate-200'
                    }`}
                  />
                ))}
              </div>
              <p className="text-sm font-semibold text-slate-700">
                Based on {info.googleReviewCount} Google Reviews
              </p>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
                <span>Supplied Research Data</span>
              </div>
            </div>

            {/* Rating distribution breakdown */}
            <div className="md:col-span-7 space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Rating Overview
              </h3>
              {ratingBars.map((bar, idx) => (
                <div key={idx} className="flex items-center gap-3 text-xs text-slate-600">
                  <span className="w-14 shrink-0 font-medium">{bar.stars}</span>
                  <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full bg-amber-400 rounded-full"
                      style={{ width: `${bar.percent}%` }}
                    />
                  </div>
                  <span className="w-8 text-right text-slate-400">{bar.percent}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-slate-500 italic text-center sm:text-left">
              Google review summary from supplied research. Direct reviews can be viewed on Google Maps.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={info.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="primary"
                  size="sm"
                  rightIcon={<ExternalLink className="w-4 h-4" />}
                >
                  View Google Reviews
                </Button>
              </a>
              <Link to="/reviews">
                <Button variant="ghost" size="sm" rightIcon={<ChevronRight className="w-4 h-4" />}>
                  Details
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
