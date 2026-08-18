import React, { useState, useEffect } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import {
  Layout,
  Save,
  Plus,
  Trash2,
  Image as ImageIcon,
  CheckCircle2,
  Clock,
  MapPin,
  Stethoscope,
  Heart,
  Award,
  ShieldCheck,
  HelpCircle,
} from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { HomepageContent, WhyChooseUsCard } from '../../types';
import { Button } from '../../components/common/Button';
import { ImageUploader } from '../../components/common/ImageUploader';
import { useToast } from '../../context/ToastContext';

export const HomepageCMS: React.FC = () => {
  const { homepageContent, updateHomepageContent } = useHospital();
  const [activeTab, setActiveTab] = useState<'hero' | 'about' | 'why' | 'cta'>('hero');
  const toast = useToast();

  const {
    register,
    handleSubmit,
    reset,
    control,
    setValue,
    watch,
    formState: { isSubmitting, isDirty },
  } = useForm<HomepageContent>({
    defaultValues: homepageContent,
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'whyChooseUsCards',
  });

  useEffect(() => {
    reset(homepageContent);
  }, [homepageContent, reset]);

  const heroImageValue = watch('heroImage');
  const aboutImageValue = watch('aboutImage');

  const onSubmit = async (data: HomepageContent) => {
    try {
      await updateHomepageContent(data);
      toast.success('Homepage CMS content updated successfully!');
    } catch (e) {
      console.error(e);
      toast.error('Failed to update homepage content.');
    }
  };

  const handleAddWhyCard = () => {
    append({
      id: 'why-' + Date.now(),
      icon: 'CheckCircle',
      title: 'New Highlight Title',
      description: 'Highlight card details to present to patients.',
    });
  };

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-700">
            Content Management
          </span>
          <h1 className="text-2xl font-bold font-heading text-slate-900 mt-0.5">
            Homepage CMS Editor
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm">
            Customize headlines, subtext, images, feature cards, and CTA buttons on the public homepage.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-2xl">
          {[
            { id: 'hero', label: 'Hero Section' },
            { id: 'about', label: 'About Section' },
            { id: 'why', label: 'Why Choose Us' },
            { id: 'cta', label: 'CTA Banner' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                activeTab === tab.id
                  ? 'bg-white text-brand-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Tab 1: Hero Section */}
        {activeTab === 'hero' && (
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
            <h3 className="text-lg font-bold font-heading text-slate-900 pb-3 border-b border-slate-100">
              Hero Section Banner Configuration
            </h3>

            <div className="space-y-4 text-xs sm:text-sm">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Main Hero Title / Headline <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  {...register('heroTitle', { required: true })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-700 font-bold"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Hero Subtitle / Description
                </label>
                <textarea
                  rows={3}
                  {...register('heroSubtitle')}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-700"
                />
              </div>

              <ImageUploader
                label="Hero Image Visual"
                value={heroImageValue || ''}
                onChange={(url) => setValue('heroImage', url, { shouldDirty: true })}
                placeholder="https://..."
                helpText="Displayed on the right side of the main hero banner on desktop view."
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Primary CTA Button Text</label>
                  <input
                    type="text"
                    {...register('heroCtaPrimaryLabel')}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Primary CTA URL / Route</label>
                  <input
                    type="text"
                    {...register('heroCtaPrimaryUrl')}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 font-mono text-xs"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: About Section */}
        {activeTab === 'about' && (
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
            <h3 className="text-lg font-bold font-heading text-slate-900 pb-3 border-b border-slate-100">
              About Section Configuration
            </h3>

            <div className="space-y-4 text-xs sm:text-sm">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  About Heading <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  {...register('aboutHeading', { required: true })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-700 font-bold"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  About Description & Overview
                </label>
                <textarea
                  rows={5}
                  {...register('aboutDescription')}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-700 leading-relaxed"
                />
              </div>

              <ImageUploader
                label="About Section Photo"
                value={aboutImageValue || ''}
                onChange={(url) => setValue('aboutImage', url, { shouldDirty: true })}
                placeholder="https://..."
                helpText="Visual representing hospital environment in the about section."
              />
            </div>
          </div>
        )}

        {/* Tab 3: Why Choose Us Cards */}
        {activeTab === 'why' && (
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-lg font-bold font-heading text-slate-900">
                Why Choose Us Highlight Cards
              </h3>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={handleAddWhyCard}
                leftIcon={<Plus className="w-4 h-4" />}
              >
                Add Highlight Card
              </Button>
            </div>

            <div className="space-y-4">
              {fields.map((field, index) => (
                <div
                  key={field.id}
                  className="p-4 rounded-2xl border border-slate-200 bg-slate-50 space-y-3 relative group"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 text-xs uppercase tracking-wider">
                      Card #{index + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => remove(index)}
                      className="p-1 text-slate-400 hover:text-red-600 rounded"
                      title="Remove card"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Icon Type</label>
                      <select
                        {...register(`whyChooseUsCards.${index}.icon` as const)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white"
                      >
                        <option value="Clock">Clock (24x7)</option>
                        <option value="MapPin">MapPin (Location)</option>
                        <option value="Stethoscope">Stethoscope (Specialties)</option>
                        <option value="Heart">Heart (Compassion)</option>
                        <option value="Award">Award (Quality)</option>
                        <option value="ShieldCheck">ShieldCheck (Trust)</option>
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block font-semibold text-slate-700 mb-1">Card Title</label>
                      <input
                        type="text"
                        {...register(`whyChooseUsCards.${index}.title` as const)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white font-semibold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 text-xs mb-1">Card Description</label>
                    <textarea
                      rows={2}
                      {...register(`whyChooseUsCards.${index}.description` as const)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs"
                    />
                  </div>
                </div>
              ))}

              {fields.length === 0 && (
                <p className="text-center py-6 text-slate-500 text-xs">
                  No highlight cards added. Click "Add Highlight Card" above.
                </p>
              )}
            </div>
          </div>
        )}

        {/* Tab 4: CTA Section */}
        {activeTab === 'cta' && (
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
            <h3 className="text-lg font-bold font-heading text-slate-900 pb-3 border-b border-slate-100">
              Bottom Call To Action (CTA) Banner
            </h3>

            <div className="space-y-4 text-xs sm:text-sm">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  CTA Banner Heading <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  {...register('ctaHeading', { required: true })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-700 font-bold"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  CTA Banner Description
                </label>
                <textarea
                  rows={2}
                  {...register('ctaDescription')}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-700"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Button Label</label>
                  <input
                    type="text"
                    {...register('ctaButtonLabel')}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Button URL / Target Route</label>
                  <input
                    type="text"
                    {...register('ctaButtonUrl')}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 font-mono text-xs"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Save Bar */}
        <div className="sticky bottom-4 z-20 bg-slate-900 text-white p-4 rounded-2xl shadow-xl flex items-center justify-between gap-4">
          <div className="text-xs text-slate-300">
            {isDirty ? '⚠️ Unsaved CMS changes pending' : 'Homepage CMS up to date'}
          </div>
          <Button
            type="submit"
            variant="primary"
            size="md"
            loading={isSubmitting}
            leftIcon={<Save className="w-4 h-4" />}
            className="bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold border-teal-500"
          >
            Save Homepage CMS
          </Button>
        </div>
      </form>
    </div>
  );
};
