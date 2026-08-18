import React, { useState, useEffect } from 'react';
import { Briefcase, Plus, Edit2, Trash2, ShieldAlert, Eye, EyeOff, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DataService } from '../../services/dataService';
import { HospitalService } from '../../types';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { Badge } from '../../components/common/Badge';
import { ImageUploader } from '../../components/common/ImageUploader';
import { useToast } from '../../context/ToastContext';
import { useHospital } from '../../context/HospitalContext';
import { useForm } from 'react-hook-form';

export const ServiceManagement: React.FC = () => {
  const [services, setServices] = useState<HospitalService[]>([]);
  const [editingService, setEditingService] = useState<HospitalService | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toast = useToast();
  const { refreshData } = useHospital();

  const { register, handleSubmit, reset, setValue, watch } = useForm<HospitalService>();
  const imageValue = watch('imageUrl') || watch('image') || '';

  const loadServices = async () => {
    const data = await DataService.getServices(false);
    setServices(data);
  };

  useEffect(() => {
    loadServices();
  }, []);

  const openAddModal = () => {
    setEditingService(null);
    reset({
      id: 'srv-' + Date.now(),
      title: '',
      slug: '',
      description: 'Hospital services and clinical care facilities.',
      shortDescription: '',
      fullDescription: '',
      iconName: 'Activity',
      imageUrl: '',
      status: 'Active',
      isActive: true,
      isConfirmed: false,
      displayOrder: services.length + 1,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (srv: HospitalService) => {
    setEditingService(srv);
    reset({
      ...srv,
      status: srv.status || (srv.isActive !== false ? 'Active' : 'Inactive'),
      isActive: srv.isActive !== false && srv.status !== 'Inactive',
      displayOrder: Number(srv.displayOrder) || 1,
    });
    setIsModalOpen(true);
  };

  const onSubmit = async (data: HospitalService) => {
    try {
      const slugValue =
        data.slug ||
        data.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '');

      const updatedService: HospitalService = {
        ...data,
        slug: slugValue,
        status: data.isActive ? 'Active' : 'Inactive',
        isActive: Boolean(data.isActive),
        displayOrder: Number(data.displayOrder) || 1,
      };

      await DataService.saveService(updatedService);
      toast.success(editingService ? 'Service updated' : 'New service added');
      setIsModalOpen(false);
      await refreshData();
      loadServices();
    } catch (e) {
      console.error(e);
      toast.error('Failed to save service');
    }
  };

  const toggleServiceActiveStatus = async (srv: HospitalService) => {
    try {
      const newStatus = srv.isActive !== false && srv.status !== 'Inactive' ? 'Inactive' : 'Active';
      const updated: HospitalService = {
        ...srv,
        status: newStatus,
        isActive: newStatus === 'Active',
      };
      await DataService.saveService(updated);
      toast.info(`Service "${srv.title}" is now ${newStatus}`);
      await refreshData();
      loadServices();
    } catch (e) {
      console.error(e);
      toast.error('Failed to toggle status');
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Delete this hospital service?')) {
      await DataService.deleteService(id);
      toast.success('Service deleted');
      await refreshData();
      loadServices();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-700">
            Departments & Facilities
          </span>
          <h1 className="text-2xl font-bold font-heading text-slate-900 mt-0.5">
            Hospital Services & Specialities Management
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm">
            Configure clinical departments, services, URL slugs, and visibility.
          </p>
        </div>

        <Button variant="primary" size="sm" onClick={openAddModal} leftIcon={<Plus className="w-4 h-4" />}>
          Add New Service
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((srv) => {
          const isAct = srv.status === 'Active' && srv.isActive !== false;
          return (
            <div
              key={srv.id}
              className={`bg-white rounded-3xl border p-6 shadow-sm flex flex-col justify-between space-y-4 transition-all ${
                !isAct ? 'border-slate-300 bg-slate-50/70 opacity-75' : 'border-slate-200'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant={isAct ? 'success' : 'neutral'} size="sm">
                    {isAct ? 'Active' : 'Inactive'}
                  </Badge>
                  <span className="bg-slate-900 text-white text-[10px] px-2 py-0.5 rounded font-mono font-bold">
                    Order: {srv.displayOrder}
                  </span>
                </div>

                <div>
                  <h3 className="font-bold text-slate-900 text-base font-heading mb-1">{srv.title}</h3>
                  <p className="text-xs text-brand-700 font-mono">/specialities/{srv.slug || 'orthopedics'}</p>
                </div>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed line-clamp-3">
                  {srv.description || srv.shortDescription}
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-100 gap-2">
                <div className="flex items-center gap-2">
                  <Button variant="secondary" size="sm" onClick={() => openEditModal(srv)} leftIcon={<Edit2 className="w-3.5 h-3.5" />}>
                    Edit
                  </Button>
                  <button
                    onClick={() => toggleServiceActiveStatus(srv)}
                    className={`p-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1 transition-colors ${
                      isAct
                        ? 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'
                        : 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                    }`}
                  >
                    {isAct ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    <span>{isAct ? 'Hide' : 'Activate'}</span>
                  </button>
                </div>

                <div className="flex items-center gap-1">
                  <Link
                    to={`/specialities/${srv.slug || 'orthopedics'}`}
                    target="_blank"
                    className="p-1.5 text-slate-400 hover:text-brand-700 rounded-lg"
                    title="View Page"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </Link>
                  <button
                    onClick={() => handleDelete(srv.id)}
                    className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg"
                    title="Delete Service"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingService ? `Edit Service: ${editingService.title}` : 'Add New Hospital Service'}
        maxWidth="lg"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 text-xs sm:text-sm">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Service / Specialty Title *</label>
            <input
              type="text"
              {...register('title', { required: true })}
              placeholder="e.g. Orthopedics & Joint Care"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-700 font-bold"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">URL Slug (e.g. orthopedics)</label>
              <input
                type="text"
                {...register('slug')}
                placeholder="orthopedics"
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-700 font-mono text-xs"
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

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Description</label>
            <textarea
              rows={3}
              {...register('description')}
              placeholder="Full service overview and patient benefits..."
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-700"
            />
          </div>

          <ImageUploader
            label="Service Feature Image"
            value={imageValue}
            onChange={(url) => setValue('imageUrl', url, { shouldDirty: true })}
            placeholder="https://..."
            helpText="Displayed on service detail pages."
          />

          <div className="flex items-center gap-3 pt-2 border-t border-slate-100">
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-800 cursor-pointer">
              <input type="checkbox" {...register('isActive')} className="rounded text-brand-700" />
              <span>Active (Show publicly on website)</span>
            </label>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
            <Button type="button" variant="secondary" size="sm" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              Save Service
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
