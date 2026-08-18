import React, { useState, useEffect } from 'react';
import { Users, Plus, Edit2, Trash2, ShieldAlert, Award, Clock, Eye, EyeOff } from 'lucide-react';
import { DataService } from '../../services/dataService';
import { Doctor } from '../../types';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { Badge } from '../../components/common/Badge';
import { ImageUploader } from '../../components/common/ImageUploader';
import { useToast } from '../../context/ToastContext';
import { useHospital } from '../../context/HospitalContext';
import { useForm } from 'react-hook-form';

export const DoctorManagement: React.FC = () => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingDoctor, setEditingDoctor] = useState<Doctor | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toast = useToast();
  const { refreshData } = useHospital();

  const { register, handleSubmit, reset, setValue, watch } = useForm<Doctor>();
  const photoValue = watch('photo') || watch('image') || '';

  const loadDoctors = async () => {
    setLoading(true);
    try {
      const data = await DataService.getDoctors(false);
      setDoctors(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDoctors();
  }, []);

  const openAddModal = () => {
    setEditingDoctor(null);
    reset({
      id: 'dr-' + Date.now(),
      name: '',
      photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
      image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
      specialization: 'Doctor information to be confirmed',
      qualification: 'Information to be confirmed by the hospital',
      experience: 'Information to be confirmed by the hospital',
      registrationNumber: 'To be confirmed',
      description: 'Practicing physician at Sridhar Multi Speciality Hospital, Santosh Nagar.',
      availability: 'Consultation by appointment (To be confirmed)',
      isConfirmed: true,
      isActive: true,
      displayOrder: doctors.length + 1,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (doc: Doctor) => {
    setEditingDoctor(doc);
    reset({
      ...doc,
      photo: doc.photo || doc.image || '',
      image: doc.image || doc.photo || '',
      isActive: doc.isActive !== false,
      displayOrder: Number(doc.displayOrder) || 1,
    });
    setIsModalOpen(true);
  };

  const onSubmit = async (data: Doctor) => {
    try {
      const doctorToSave: Doctor = {
        ...data,
        photo: data.photo || data.image,
        image: data.image || data.photo,
        isActive: Boolean(data.isActive),
        displayOrder: Number(data.displayOrder) || 1,
      };
      await DataService.saveDoctor(doctorToSave);
      toast.success(editingDoctor ? 'Doctor profile updated' : 'New doctor added');
      setIsModalOpen(false);
      await refreshData();
      loadDoctors();
    } catch (e) {
      console.error(e);
      toast.error('Failed to save doctor profile');
    }
  };

  const toggleDoctorActiveStatus = async (doc: Doctor) => {
    try {
      const updated = { ...doc, isActive: !doc.isActive };
      await DataService.saveDoctor(updated);
      toast.info(`${doc.name} is now ${updated.isActive ? 'Active (Publicly Visible)' : 'Deactivated (Hidden)'}`);
      await refreshData();
      loadDoctors();
    } catch (e) {
      console.error(e);
      toast.error('Failed to update status');
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to remove this doctor profile?')) {
      await DataService.deleteDoctor(id);
      toast.success('Doctor profile removed');
      await refreshData();
      loadDoctors();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-700">
            Medical Faculty
          </span>
          <h1 className="text-2xl font-bold font-heading text-slate-900 mt-0.5">
            Doctor Profile Management
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm">
            Add, edit qualifications, toggle visibility, and upload photos for hospital physicians.
          </p>
        </div>

        <Button variant="primary" size="sm" onClick={openAddModal} leftIcon={<Plus className="w-4 h-4" />}>
          Add Doctor Profile
        </Button>
      </div>

      {/* Grid of Doctor Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {doctors.map((doc) => (
          <div
            key={doc.id}
            className={`bg-white rounded-3xl border transition-all duration-200 overflow-hidden shadow-sm flex flex-col justify-between ${
              doc.isActive === false ? 'border-slate-300 bg-slate-50/70 opacity-75' : 'border-slate-200'
            }`}
          >
            <div>
              <div className="relative h-48 bg-slate-100">
                <img
                  src={doc.image || doc.photo || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80'}
                  alt={doc.name}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute top-3 left-3 flex gap-1.5 flex-wrap">
                  <Badge variant={doc.isActive !== false ? 'success' : 'neutral'} size="sm">
                    {doc.isActive !== false ? 'Active' : 'Inactive / Hidden'}
                  </Badge>
                  <span className="bg-slate-900/80 text-white text-[10px] px-2 py-0.5 rounded font-mono font-bold">
                    Order: {doc.displayOrder}
                  </span>
                </div>
              </div>

              <div className="p-5 space-y-3">
                <div>
                  <h3 className="font-bold text-slate-900 text-lg font-heading">{doc.name}</h3>
                  <p className="text-xs text-brand-700 font-medium">{doc.specialization}</p>
                </div>

                <div className="space-y-1.5 text-xs text-slate-600">
                  <div><strong>Qualification:</strong> {doc.qualification}</div>
                  <div><strong>Experience:</strong> {doc.experience}</div>
                  <div><strong>Availability:</strong> {doc.availability}</div>
                  <div><strong>Reg No:</strong> {doc.registrationNumber}</div>
                </div>

                <p className="text-xs text-slate-500 line-clamp-2 pt-2 border-t border-slate-100">
                  {doc.description}
                </p>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Button variant="secondary" size="sm" onClick={() => openEditModal(doc)} leftIcon={<Edit2 className="w-3.5 h-3.5" />}>
                  Edit
                </Button>
                <button
                  onClick={() => toggleDoctorActiveStatus(doc)}
                  className={`p-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1 transition-colors ${
                    doc.isActive !== false
                      ? 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'
                      : 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                  }`}
                  title={doc.isActive !== false ? 'Hide from public Doctors page' : 'Make active on public website'}
                >
                  {doc.isActive !== false ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>{doc.isActive !== false ? 'Hide' : 'Activate'}</span>
                </button>
              </div>

              <button
                onClick={() => handleDelete(doc.id)}
                className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                title="Delete Doctor Profile"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Doctor Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingDoctor ? `Edit Profile: ${editingDoctor.name}` : 'Add Doctor Profile'}
        maxWidth="xl"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 text-xs sm:text-sm">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Doctor Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              {...register('name', { required: true })}
              placeholder="e.g. Dr. Sreekanth"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-700 font-bold"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Specialization</label>
              <input
                type="text"
                {...register('specialization')}
                placeholder="e.g. Orthopedics & Joint Specialist"
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-700"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Qualifications / Degrees</label>
              <input
                type="text"
                {...register('qualification')}
                placeholder="Information to be confirmed by the hospital"
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-700"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Years of Experience</label>
              <input
                type="text"
                {...register('experience')}
                placeholder="Information to be confirmed by the hospital"
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-700"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Medical Registration Number</label>
              <input
                type="text"
                {...register('registrationNumber')}
                placeholder="To be confirmed"
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-700 font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Availability / Consultation Timings</label>
              <input
                type="text"
                {...register('availability')}
                placeholder="24×7 Listed / On Consultation (To be confirmed)"
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-700"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Display Order</label>
              <input
                type="number"
                {...register('displayOrder')}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-700"
              />
            </div>
          </div>

          <ImageUploader
            label="Doctor Photograph"
            value={photoValue}
            onChange={(url) => {
              setValue('photo', url, { shouldDirty: true });
              setValue('image', url, { shouldDirty: true });
            }}
            placeholder="https://..."
            helpText="Upload a high quality photo or provide image CDN link."
          />

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Doctor Profile / Biography</label>
            <textarea
              rows={3}
              {...register('description')}
              placeholder="Practicing physician profile details..."
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-700"
            />
          </div>

          <div className="flex items-center gap-3 pt-2 border-t border-slate-100">
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-800 cursor-pointer">
              <input type="checkbox" {...register('isActive')} className="rounded text-brand-700" />
              <span>Active (Show publicly on doctors page)</span>
            </label>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
            <Button type="button" variant="secondary" size="sm" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              Save Doctor Profile
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
