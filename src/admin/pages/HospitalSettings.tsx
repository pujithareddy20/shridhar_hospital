import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Settings, Save, ShieldAlert, CheckCircle2, Phone, MapPin } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { HospitalInfo } from '../../types';
import { Button } from '../../components/common/Button';
import { useToast } from '../../context/ToastContext';

export const HospitalSettings: React.FC = () => {
  const { info, updateHospitalInfo } = useHospital();
  const toast = useToast();

  const {
    register,
    handleSubmit,
    reset,
    formState: { isDirty, isSubmitting },
  } = useForm<HospitalInfo>({
    defaultValues: info,
  });

  useEffect(() => {
    reset(info);
  }, [info, reset]);

  const onSubmit = async (data: HospitalInfo) => {
    try {
      await updateHospitalInfo({
        ...data,
        googleRating: Number(data.googleRating) || 3.9,
        googleReviewCount: Number(data.googleReviewCount) || 49,
        showDemoNotice: Boolean(data.showDemoNotice),
        is24x7: Boolean(data.is24x7),
      });
      toast.success('Hospital settings and contact information updated');
    } catch (e) {
      console.error(e);
      toast.error('Failed to update hospital settings');
    }
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-700">
            System Configuration
          </span>
          <h1 className="text-2xl font-bold font-heading text-slate-900 mt-0.5">
            Hospital Settings & Branding
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm">
            Configure contact helplines, addresses, operating hours, and website notices.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {/* Section 1: Basic Hospital Identity */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
          <h3 className="text-lg font-bold font-heading text-slate-900 pb-3 border-b border-slate-100 flex items-center gap-2">
            <Settings className="w-5 h-5 text-teal-700" />
            <span>Hospital Identity & Headlines</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs sm:text-sm">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Hospital Official Name</label>
              <input
                type="text"
                {...register('name', { required: true })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-700"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Hospital Type</label>
              <input
                type="text"
                {...register('type')}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-700"
              />
            </div>
          </div>

          <div className="space-y-4 text-xs sm:text-sm">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Hero Main Headline</label>
              <input
                type="text"
                {...register('heroHeadline')}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-700 font-medium"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Hero Subheadline / Value Proposition</label>
              <textarea
                rows={2}
                {...register('heroSubheadline')}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-700"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Contact & Phone Numbers */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
          <h3 className="text-lg font-bold font-heading text-slate-900 pb-3 border-b border-slate-100 flex items-center gap-2">
            <Phone className="w-5 h-5 text-teal-700" />
            <span>Contact Helplines & WhatsApp</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs sm:text-sm">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Display Phone Number</label>
              <input
                type="text"
                {...register('phone', { required: true })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-700 font-mono"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Raw Dial Phone Number (with +91)</label>
              <input
                type="text"
                {...register('phoneRaw', { required: true })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-700 font-mono"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">WhatsApp Number (Display)</label>
              <input
                type="text"
                {...register('whatsappNumber')}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-700 font-mono"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">WhatsApp Raw (Digits only for wa.me link)</label>
              <input
                type="text"
                {...register('whatsappRaw')}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-700 font-mono"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Contact Email Address</label>
              <input
                type="email"
                {...register('email')}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-700"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Hospital Timings Listing</label>
              <input
                type="text"
                {...register('timingListing')}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-700"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Address & Maps Navigation */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
          <h3 className="text-lg font-bold font-heading text-slate-900 pb-3 border-b border-slate-100 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-teal-700" />
            <span>Address & Google Maps Links</span>
          </h3>

          <div className="space-y-4 text-xs sm:text-sm">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Full Postal Address</label>
              <textarea
                rows={2}
                {...register('address', { required: true })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-700"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Nearby Landmark</label>
                <input
                  type="text"
                  {...register('landmark')}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-700"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Google Maps Directions URL</label>
                <input
                  type="text"
                  {...register('googleMapsDirectionsUrl')}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-700 font-mono text-xs"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Section 4: Demo / Concept Notice Switch */}
        <div className="bg-amber-50/80 rounded-3xl border border-amber-200 p-6 sm:p-8 shadow-sm space-y-4">
          <h3 className="text-lg font-bold font-heading text-amber-950 flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-amber-700" />
            <span>Proposal & Demo Concept Mode</span>
          </h3>
          <p className="text-xs text-amber-900 leading-relaxed">
            During client presentation, keep this notice active. Once the hospital gives production approval, uncheck the box to convert the site to full official production.
          </p>

          <div className="space-y-3 pt-2">
            <label className="flex items-center gap-3 text-xs sm:text-sm font-semibold text-slate-900 cursor-pointer">
              <input
                type="checkbox"
                {...register('showDemoNotice')}
                className="w-4 h-4 rounded text-brand-700 focus:ring-brand-700"
              />
              <span>Display Demo Concept Notice in footer and badge sections</span>
            </label>

            <div>
              <label className="block font-semibold text-slate-700 text-xs mb-1">Demo Notice Copy</label>
              <input
                type="text"
                {...register('demoNotice')}
                className="w-full px-3.5 py-2 rounded-xl border border-amber-300 bg-white text-xs"
              />
            </div>
          </div>
        </div>

        {/* Save Bar */}
        <div className="sticky bottom-4 z-20 bg-slate-900 text-white p-4 rounded-2xl shadow-xl flex items-center justify-between gap-4">
          <div className="text-xs text-slate-300">
            {isDirty ? '⚠️ You have unsaved changes' : 'All settings up to date'}
          </div>
          <Button
            type="submit"
            variant="primary"
            size="md"
            loading={isSubmitting}
            leftIcon={<Save className="w-4 h-4" />}
            className="bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold border-teal-500"
          >
            Save All Settings
          </Button>
        </div>
      </form>
    </div>
  );
};
