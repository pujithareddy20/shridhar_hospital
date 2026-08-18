import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { User, Phone, Mail, MessageSquare, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from '../common/Button';
import { DataService } from '../../services/dataService';
import { useToast } from '../../context/ToastContext';

interface ContactFormData {
  name: string;
  mobile: string;
  email?: string;
  message: string;
}

export const ContactForm: React.FC = () => {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const toast = useToast();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    setSubmitting(true);
    try {
      await DataService.createEnquiry({
        name: data.name.trim(),
        mobile: data.mobile.trim(),
        email: data.email?.trim() || '',
        message: data.message.trim(),
      });
      setSubmitted(true);
      toast.success('Your message has been sent to the hospital desk.', 'Enquiry Received');
      reset();
    } catch (err) {
      console.error(err);
      toast.error('Failed to submit enquiry. Please call directly at 099894 44608.', 'Error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-card">
      <h3 className="text-xl sm:text-2xl font-bold font-heading text-slate-900 mb-2">
        Send an Enquiry
      </h3>
      <p className="text-slate-600 text-xs sm:text-sm mb-6">
        Have a question for our hospital? Send us a message and our team will get back to you.
      </p>

      {submitted ? (
        <div className="p-6 rounded-2xl bg-teal-50 border border-teal-200 text-center space-y-3">
          <CheckCircle className="w-10 h-10 text-teal-600 mx-auto" />
          <h4 className="font-bold text-slate-900 text-lg">Thank you!</h4>
          <p className="text-slate-600 text-sm">
            Your enquiry has been received. Our hospital front desk will reach out to you shortly.
          </p>
          <Button variant="outline" size="sm" onClick={() => setSubmitted(false)}>
            Send Another Message
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          {/* Name */}
          <div>
            <label htmlFor="contact-name" className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1">
              Your Name <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <User className="w-4 h-4" />
              </div>
              <input
                id="contact-name"
                type="text"
                {...register('name', { required: 'Name is required' })}
                placeholder="Full Name"
                className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm focus:ring-2 focus:ring-brand-700 transition-colors ${
                  errors.name ? 'border-red-400 bg-red-50/20' : 'border-slate-300 bg-white'
                }`}
              />
            </div>
            {errors.name && (
              <p className="text-red-600 text-xs mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3 shrink-0" />
                {errors.name.message}
              </p>
            )}
          </div>

          {/* Mobile */}
          <div>
            <label htmlFor="contact-mobile" className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1">
              Mobile Number <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Phone className="w-4 h-4" />
              </div>
              <input
                id="contact-mobile"
                type="tel"
                {...register('mobile', {
                  required: 'Mobile number is required',
                  pattern: { value: /^[0-9+ ]{10,14}$/, message: 'Please enter a valid phone number' },
                })}
                placeholder="Mobile number"
                className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm focus:ring-2 focus:ring-brand-700 transition-colors ${
                  errors.mobile ? 'border-red-400 bg-red-50/20' : 'border-slate-300 bg-white'
                }`}
              />
            </div>
            {errors.mobile && (
              <p className="text-red-600 text-xs mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3 shrink-0" />
                {errors.mobile.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="contact-email" className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1">
              Email Address <span className="text-slate-400 font-normal">(Optional)</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Mail className="w-4 h-4" />
              </div>
              <input
                id="contact-email"
                type="email"
                {...register('email')}
                placeholder="Email address"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm focus:ring-2 focus:ring-brand-700 transition-colors"
              />
            </div>
          </div>

          {/* Message */}
          <div>
            <label htmlFor="contact-message" className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1">
              Message / Enquiry <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute top-3 left-3.5 pointer-events-none text-slate-400">
                <MessageSquare className="w-4 h-4" />
              </div>
              <textarea
                id="contact-message"
                rows={4}
                {...register('message', { required: 'Please type your enquiry message' })}
                placeholder="How can we assist you?"
                className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm focus:ring-2 focus:ring-brand-700 transition-colors ${
                  errors.message ? 'border-red-400 bg-red-50/20' : 'border-slate-300 bg-white'
                }`}
              />
            </div>
            {errors.message && (
              <p className="text-red-600 text-xs mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3 shrink-0" />
                {errors.message.message}
              </p>
            )}
          </div>

          <Button type="submit" variant="primary" size="md" loading={submitting} className="w-full">
            Submit Enquiry
          </Button>
        </form>
      )}
    </div>
  );
};
