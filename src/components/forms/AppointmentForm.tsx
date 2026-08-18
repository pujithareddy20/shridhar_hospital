import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  Clock,
  User,
  Phone,
  Mail,
  FileText,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
} from 'lucide-react';
import { Button } from '../common/Button';
import { DataService } from '../../services/dataService';
import { useToast } from '../../context/ToastContext';
import { useHospital } from '../../context/HospitalContext';
import { Appointment } from '../../types';

interface FormData {
  fullName: string;
  mobileNumber: string;
  email?: string;
  department: string;
  preferredDate: string;
  preferredTime: string;
  message?: string;
}

interface AppointmentFormProps {
  defaultDepartment?: string;
  defaultDoctor?: string;
  onSuccess?: (appointment: Appointment) => void;
}

export const AppointmentForm: React.FC<AppointmentFormProps> = ({
  defaultDepartment = 'Orthopedics',
  defaultDoctor,
  onSuccess,
}) => {
  const [submitting, setSubmitting] = useState(false);
  const [createdAppointment, setCreatedAppointment] = useState<Appointment | null>(null);
  const { specialties } = useHospital();
  const toast = useToast();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      department: defaultDepartment,
      preferredTime: 'Morning (10:00 AM - 01:00 PM)',
      message: defaultDoctor ? `Consultation requested with ${defaultDoctor}` : '',
    },
  });

  const onSubmit = async (data: FormData) => {
    setSubmitting(true);
    try {
      const result = await DataService.createAppointment({
        fullName: data.fullName.trim(),
        mobileNumber: data.mobileNumber.trim(),
        email: data.email?.trim() || '',
        department: data.department,
        preferredDate: data.preferredDate,
        preferredTime: data.preferredTime,
        message: data.message?.trim() || '',
      });

      setCreatedAppointment(result);
      toast.success(
        `Appointment request received with Ref: ${result.referenceCode}. The hospital will call you to confirm.`,
        'Request Submitted'
      );
      if (onSuccess) onSuccess(result);
    } catch (err) {
      console.error(err);
      toast.error('Could not submit appointment request. Please try calling directly.', 'Submission Error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setCreatedAppointment(null);
    reset();
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 lg:p-10 shadow-card">
      <AnimatePresence mode="wait">
        {createdAppointment ? (
          <motion.div
            key="success-view"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="text-center py-6 sm:py-8 space-y-6"
          >
            <div className="w-16 h-16 rounded-full bg-teal-100 text-brand-700 flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2 max-w-md mx-auto">
              <h3 className="text-2xl font-bold font-heading text-slate-900">
                Appointment Request Received
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Thank you, <strong className="text-slate-900">{createdAppointment.fullName}</strong>. Your appointment request has been recorded.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-teal-50 border border-teal-200/70 max-w-md mx-auto text-left space-y-2">
              <div className="flex justify-between items-center text-xs text-slate-500 pb-2 border-b border-teal-200/50">
                <span>Reference Code:</span>
                <span className="font-mono font-bold text-slate-900 bg-white px-2 py-0.5 rounded border border-teal-200">
                  {createdAppointment.referenceCode}
                </span>
              </div>
              <div className="text-xs text-slate-700 space-y-1">
                <div><strong>Department:</strong> {createdAppointment.department}</div>
                <div><strong>Requested Date:</strong> {createdAppointment.preferredDate}</div>
                <div><strong>Slot:</strong> {createdAppointment.preferredTime}</div>
                <div><strong>Contact:</strong> {createdAppointment.mobileNumber}</div>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 text-amber-900 text-xs p-3.5 rounded-xl max-w-md mx-auto text-left flex gap-2.5">
              <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <span>
                <strong>Important Notice:</strong> This is a booking request, not an instant medical confirmation. Hospital staff will call you to confirm doctor availability and exact consultation slot.
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <Button variant="outline" size="sm" onClick={handleReset}>
                Request Another Appointment
              </Button>
              <a href="tel:09989444608">
                <Button variant="primary" size="sm" leftIcon={<Phone className="w-4 h-4" />}>
                  Call Hospital (099894 44608)
                </Button>
              </a>
            </div>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
            <div className="border-b border-slate-100 pb-4 mb-6">
              <h3 className="text-xl sm:text-2xl font-bold font-heading text-slate-900">
                Request an Appointment
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm mt-1">
                Fill out your details below. Our hospital front desk will call you to confirm availability.
              </p>
            </div>

            {/* Grid 1: Name & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Full Name */}
              <div>
                <label htmlFor="fullName" className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1.5">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <User className="w-4 h-4" />
                  </div>
                  <input
                    id="fullName"
                    type="text"
                    {...register('fullName', {
                      required: 'Patient name is required',
                      minLength: { value: 2, message: 'Please enter at least 2 characters' },
                    })}
                    placeholder="e.g. Ramesh Kumar"
                    className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm sm:text-base focus:ring-2 focus:ring-brand-700 transition-colors ${
                      errors.fullName ? 'border-red-400 bg-red-50/20' : 'border-slate-300 bg-white'
                    }`}
                  />
                </div>
                {errors.fullName && (
                  <p className="text-red-600 text-xs mt-1 flex items-center gap-1" role="alert">
                    <AlertCircle className="w-3 h-3 shrink-0" />
                    {errors.fullName.message}
                  </p>
                )}
              </div>

              {/* Mobile Number */}
              <div>
                <label htmlFor="mobileNumber" className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1.5">
                  Mobile Number <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Phone className="w-4 h-4" />
                  </div>
                  <input
                    id="mobileNumber"
                    type="tel"
                    {...register('mobileNumber', {
                      required: 'Mobile number is required for confirmation call',
                      pattern: {
                        value: /^[0-9+ ]{10,14}$/,
                        message: 'Please enter a valid 10-digit mobile number',
                      },
                    })}
                    placeholder="e.g. 9989444608"
                    className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm sm:text-base focus:ring-2 focus:ring-brand-700 transition-colors ${
                      errors.mobileNumber ? 'border-red-400 bg-red-50/20' : 'border-slate-300 bg-white'
                    }`}
                  />
                </div>
                {errors.mobileNumber && (
                  <p className="text-red-600 text-xs mt-1 flex items-center gap-1" role="alert">
                    <AlertCircle className="w-3 h-3 shrink-0" />
                    {errors.mobileNumber.message}
                  </p>
                )}
              </div>
            </div>

            {/* Grid 2: Email & Department */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Email (Optional) */}
              <div>
                <label htmlFor="email" className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1.5">
                  Email Address <span className="text-slate-400 font-normal">(Optional)</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    id="email"
                    type="email"
                    {...register('email', {
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Invalid email address',
                      },
                    })}
                    placeholder="e.g. name@example.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm sm:text-base focus:ring-2 focus:ring-brand-700 transition-colors"
                  />
                </div>
                {errors.email && (
                  <p className="text-red-600 text-xs mt-1">{errors.email.message}</p>
                )}
              </div>

              {/* Department */}
              <div>
                <label htmlFor="department" className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1.5">
                  Department / Specialty <span className="text-red-500">*</span>
                </label>
                <select
                  id="department"
                  {...register('department', { required: 'Please select a department' })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm sm:text-base focus:ring-2 focus:ring-brand-700 transition-colors"
                >
                  <option value="Orthopedics">Orthopedics (Identified Specialty)</option>
                  <option value="Gynecology">Gynecology (Identified Specialty)</option>
                  <option value="General Medicine">General Medicine & Multi-Speciality</option>
                  {specialties
                    .filter((s) => s.slug !== 'orthopedics' && s.slug !== 'gynecology' && s.slug !== 'general-medicine')
                    .map((s) => (
                      <option key={s.id} value={s.name}>
                        {s.name}
                      </option>
                    ))}
                </select>
              </div>
            </div>

            {/* Grid 3: Preferred Date & Time */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Preferred Date */}
              <div>
                <label htmlFor="preferredDate" className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1.5">
                  Preferred Date <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <input
                    id="preferredDate"
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    {...register('preferredDate', { required: 'Please select a preferred date' })}
                    className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm sm:text-base focus:ring-2 focus:ring-brand-700 transition-colors ${
                      errors.preferredDate ? 'border-red-400 bg-red-50/20' : 'border-slate-300 bg-white'
                    }`}
                  />
                </div>
                {errors.preferredDate && (
                  <p className="text-red-600 text-xs mt-1">{errors.preferredDate.message}</p>
                )}
              </div>

              {/* Preferred Time Slot */}
              <div>
                <label htmlFor="preferredTime" className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1.5">
                  Preferred Time Slot <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Clock className="w-4 h-4" />
                  </div>
                  <select
                    id="preferredTime"
                    {...register('preferredTime', { required: 'Please select a time slot' })}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm sm:text-base focus:ring-2 focus:ring-brand-700 transition-colors"
                  >
                    <option value="Morning (10:00 AM - 01:00 PM)">Morning (10:00 AM - 01:00 PM)</option>
                    <option value="Afternoon (01:00 PM - 04:00 PM)">Afternoon (01:00 PM - 04:00 PM)</option>
                    <option value="Evening (05:00 PM - 09:00 PM)">Evening (05:00 PM - 09:00 PM)</option>
                    <option value="24x7 Facility Consultation">24x7 Facility Consultation</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Message / Symptoms note */}
            <div>
              <label htmlFor="message" className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1.5">
                Reason for Consultation / Doctor Preference <span className="text-slate-400 font-normal">(Optional)</span>
              </label>
              <div className="relative">
                <div className="absolute top-3 left-3.5 pointer-events-none text-slate-400">
                  <FileText className="w-4 h-4" />
                </div>
                <textarea
                  id="message"
                  rows={3}
                  {...register('message')}
                  placeholder="Briefly state your concern or preferred doctor (e.g. Dr. Sreekanth, Dr. T. Narendra, Dr. Pallavi P.). Do not submit sensitive medical files here."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm sm:text-base focus:ring-2 focus:ring-brand-700 transition-colors"
                />
              </div>
            </div>

            {/* Clarification Box */}
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-xs text-slate-600 flex items-start gap-2.5">
              <HelpCircle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
              <span>
                By submitting this request, you agree to be contacted by Sridhar Multi Speciality Hospital staff via call or SMS/WhatsApp regarding your appointment scheduling.
              </span>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={submitting}
              className="w-full shadow-md"
            >
              Request Appointment
            </Button>
          </form>
        )}
      </AnimatePresence>
    </div>
  );
};
