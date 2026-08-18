import React from 'react';
import { Star, CheckCircle, ShieldAlert } from 'lucide-react';
import { Testimonial } from '../../types';
import { Badge } from '../common/Badge';

interface ReviewCardProps {
  testimonial: Testimonial;
}

export const ReviewCard: React.FC<ReviewCardProps> = ({ testimonial }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-sm hover:shadow-card transition-all duration-200 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-1" aria-label={`Rating: ${testimonial.rating} out of 5 stars`}>
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`w-4 h-4 ${
                  star <= testimonial.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-200'
                }`}
              />
            ))}
          </div>
          {testimonial.isDemoPlaceholder ? (
            <Badge variant="demo" size="sm" icon={<ShieldAlert className="w-3 h-3" />}>
              Demo Record
            </Badge>
          ) : (
            <Badge variant="verified" size="sm" icon={<CheckCircle className="w-3 h-3" />}>
              Verified
            </Badge>
          )}
        </div>

        <p className="text-slate-700 text-sm sm:text-base leading-relaxed italic mb-4">
          "{testimonial.review}"
        </p>
      </div>

      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
        <span className="font-semibold text-slate-800">{testimonial.patientName}</span>
        <span>{testimonial.source}</span>
      </div>
    </div>
  );
};
