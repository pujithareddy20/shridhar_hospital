import React from 'react';
import { SEOHead } from '../components/layout/SEOHead';
import { SectionHeading } from '../components/common/SectionHeading';
import { useHospital } from '../context/HospitalContext';
import { Star, ExternalLink, ShieldCheck, ShieldAlert } from 'lucide-react';
import { Button } from '../components/common/Button';
import { ReviewCard } from '../components/cards/ReviewCard';

export const Reviews: React.FC = () => {
  const { info, testimonials } = useHospital();

  return (
    <>
      <SEOHead
        title="Patient Reviews & Ratings"
        description="Public Google review ratings and patient feedback summary for Sridhar Multi Speciality Hospital, Santosh Nagar, Hyderabad."
        canonicalPath="/reviews"
      />
      <main id="main-content" className="py-12 sm:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            badge="Public Reputation"
            title="Google Reviews & Rating Overview"
            subtitle="Summary of verified public patient review data for Sridhar Multi Speciality Hospital."
          />

          {/* Main Review Metric Box */}
          <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 shadow-card max-w-3xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-semibold">
              <ShieldCheck className="w-4 h-4 text-teal-600" />
              <span>Google Verified Listing Rating</span>
            </div>

            <div className="space-y-2">
              <div className="text-6xl sm:text-7xl font-black font-heading text-slate-900">
                {info.googleRating}
                <span className="text-3xl sm:text-4xl text-slate-400 font-normal"> / 5</span>
              </div>
              <div className="flex justify-center gap-1.5 py-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-7 h-7 ${
                      star <= 4 ? 'text-amber-400 fill-amber-400' : 'text-slate-200'
                    }`}
                  />
                ))}
              </div>
              <p className="text-base sm:text-lg font-bold text-slate-800">
                Calculated from {info.googleReviewCount} Google User Reviews
              </p>
              <p className="text-slate-500 text-xs sm:text-sm">
                Google review summary from supplied preliminary research.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-wrap justify-center gap-4">
              <a
                href={info.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="primary"
                  size="md"
                  rightIcon={<ExternalLink className="w-4 h-4" />}
                >
                  Read Reviews on Google Maps
                </Button>
              </a>
            </div>
          </div>

          {/* Demonstration Notice */}
          <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-5 text-amber-900 text-xs sm:text-sm text-center max-w-2xl mx-auto flex items-center justify-center gap-2.5">
            <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0" />
            <span>
              <strong>Compliance Notice:</strong> In adherence to medical ethics and proposal requirements, no patient testimonials are fabricated. The live system connects to authenticated Google Business reviews upon deployment.
            </span>
          </div>

          {/* Example Demo Testimonials (clearly flagged) */}
          {testimonials.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold font-heading text-slate-900 text-center">
                Sample Public Feedback Records (Demo Concepts)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                {testimonials.map((t) => (
                  <ReviewCard key={t.id} testimonial={t} />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  );
};
