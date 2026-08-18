import React, { useState, useEffect } from 'react';
import { Star, Plus, Trash2, ShieldAlert } from 'lucide-react';
import { DataService } from '../../services/dataService';
import { Testimonial } from '../../types';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { Badge } from '../../components/common/Badge';
import { useToast } from '../../context/ToastContext';
import { useHospital } from '../../context/HospitalContext';
import { useForm } from 'react-hook-form';

export const TestimonialManagement: React.FC = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toast = useToast();
  const { refreshData } = useHospital();

  const { register, handleSubmit, reset } = useForm<Testimonial>();

  const loadTestimonials = async () => {
    const data = await DataService.getTestimonials();
    setTestimonials(data);
  };

  useEffect(() => {
    loadTestimonials();
  }, []);

  const openAddModal = () => {
    reset({
      id: 't-' + Date.now(),
      patientName: '',
      review: '',
      rating: 5,
      date: 'Verified Review',
      status: 'Published',
      source: 'Google Review',
      isDemoPlaceholder: false,
    });
    setIsModalOpen(true);
  };

  const onSubmit = async (data: Testimonial) => {
    try {
      await DataService.saveTestimonial({
        ...data,
        rating: Number(data.rating),
        isDemoPlaceholder: Boolean(data.isDemoPlaceholder),
      });
      toast.success('Testimonial record saved');
      setIsModalOpen(false);
      await refreshData();
      loadTestimonials();
    } catch (e) {
      console.error(e);
      toast.error('Failed to save testimonial');
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Delete this testimonial record?')) {
      await DataService.deleteTestimonial(id);
      toast.success('Testimonial deleted');
      await refreshData();
      loadTestimonials();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-700">
            Reviews & Testimonials
          </span>
          <h1 className="text-2xl font-bold font-heading text-slate-900 mt-0.5">
            Testimonial Management
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm">
            Manage authenticated patient feedback and Google Reviews. No fabricated reviews in production.
          </p>
        </div>

        <Button variant="primary" size="sm" onClick={openAddModal} leftIcon={<Plus className="w-4 h-4" />}>
          Add Review Record
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {testimonials.map((t) => (
          <div key={t.id} className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex text-amber-400">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                {t.isDemoPlaceholder && (
                  <Badge variant="demo" size="sm" icon={<ShieldAlert className="w-3 h-3" />}>
                    Demo Concept
                  </Badge>
                )}
              </div>

              <p className="text-slate-700 text-sm italic leading-relaxed">"{t.review}"</p>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs">
              <span className="font-bold text-slate-900">{t.patientName}</span>
              <button
                onClick={() => handleDelete(t.id)}
                className="p-1 text-slate-400 hover:text-red-600 rounded"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add Review / Testimonial">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 text-xs sm:text-sm">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Patient Name *</label>
            <input
              type="text"
              {...register('patientName', { required: true })}
              placeholder="e.g. Ramesh K."
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-700"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Rating (1 to 5) *</label>
            <select {...register('rating')} className="w-full px-3.5 py-2 rounded-xl border border-slate-300">
              <option value={5}>5 Stars - Excellent</option>
              <option value={4}>4 Stars - Very Good</option>
              <option value={3}>3 Stars - Average</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Review Feedback *</label>
            <textarea
              rows={3}
              {...register('review', { required: true })}
              placeholder="Enter verified patient feedback..."
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-700"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Source / Attribution</label>
            <input
              type="text"
              {...register('source')}
              placeholder="Google Review / Direct Feedback"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-700"
            />
          </div>

          <div className="flex items-center gap-2">
            <input type="checkbox" id="isDemoReview" {...register('isDemoPlaceholder')} />
            <label htmlFor="isDemoReview" className="text-xs text-slate-600">Mark as Demo Record</label>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
            <Button type="button" variant="secondary" size="sm" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              Save Review
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
