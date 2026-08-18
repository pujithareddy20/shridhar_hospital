import React, { useState, useEffect } from 'react';
import { Image as ImageIcon, Plus, Edit2, Trash2, ShieldAlert, Eye, EyeOff } from 'lucide-react';
import { DataService } from '../../services/dataService';
import { GalleryItem, GalleryCategory } from '../../types';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { Badge } from '../../components/common/Badge';
import { ImageUploader } from '../../components/common/ImageUploader';
import { useToast } from '../../context/ToastContext';
import { useHospital } from '../../context/HospitalContext';
import { useForm } from 'react-hook-form';

export const GalleryManagement: React.FC = () => {
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [editingItem, setEditingItem] = useState<GalleryItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toast = useToast();
  const { refreshData } = useHospital();

  const { register, handleSubmit, reset, setValue, watch } = useForm<GalleryItem>();
  const imageUrlValue = watch('imageUrl') || '';

  const loadGallery = async () => {
    const data = await DataService.getGallery(false);
    setGallery(data);
  };

  useEffect(() => {
    loadGallery();
  }, []);

  const openAddModal = () => {
    setEditingItem(null);
    reset({
      id: 'g-' + Date.now(),
      title: '',
      category: 'Hospital',
      imageUrl: '',
      thumbnailUrl: '',
      altText: '',
      isDemoPlaceholder: false,
      isActive: true,
      displayOrder: gallery.length + 1,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (item: GalleryItem) => {
    setEditingItem(item);
    reset({
      ...item,
      isActive: item.isActive !== false,
      displayOrder: Number(item.displayOrder) || 1,
    });
    setIsModalOpen(true);
  };

  const onSubmit = async (data: GalleryItem) => {
    try {
      const itemToSave: GalleryItem = {
        ...data,
        category: data.category as GalleryCategory,
        altText: data.altText || data.title,
        isActive: Boolean(data.isActive),
        isDemoPlaceholder: Boolean(data.isDemoPlaceholder),
        displayOrder: Number(data.displayOrder) || 1,
        uploadedAt: data.uploadedAt || new Date().toISOString().split('T')[0],
      };

      if (editingItem) {
        await DataService.saveGalleryItem(itemToSave);
        toast.success('Gallery image updated');
      } else {
        await DataService.addGalleryItem(itemToSave);
        toast.success('Gallery image added');
      }

      setIsModalOpen(false);
      await refreshData();
      loadGallery();
    } catch (e) {
      console.error(e);
      toast.error('Failed to save image');
    }
  };

  const toggleGalleryActiveStatus = async (item: GalleryItem) => {
    try {
      const updated = { ...item, isActive: !item.isActive };
      await DataService.saveGalleryItem(updated);
      toast.info(`Image is now ${updated.isActive ? 'Active (Public)' : 'Hidden'}`);
      await refreshData();
      loadGallery();
    } catch (e) {
      console.error(e);
      toast.error('Failed to update image status');
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Delete this image from gallery?')) {
      await DataService.deleteGalleryItem(id);
      toast.success('Image deleted');
      await refreshData();
      loadGallery();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-700">
            Media & Facilities
          </span>
          <h1 className="text-2xl font-bold font-heading text-slate-900 mt-0.5">
            Gallery Photo Management
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm">
            Upload and organize official hospital photography and equipment visuals.
          </p>
        </div>

        <Button variant="primary" size="sm" onClick={openAddModal} leftIcon={<Plus className="w-4 h-4" />}>
          Upload / Add Photo
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {gallery.map((img) => (
          <div
            key={img.id}
            className={`bg-white rounded-3xl border overflow-hidden shadow-sm flex flex-col justify-between transition-all ${
              img.isActive === false ? 'border-slate-300 bg-slate-50/70 opacity-75' : 'border-slate-200'
            }`}
          >
            <div className="relative h-44 bg-slate-900">
              <img src={img.imageUrl} alt={img.altText} className="w-full h-full object-cover" />
              <div className="absolute top-3 left-3 flex gap-1.5 flex-wrap">
                <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-900/80 text-teal-300">
                  {img.category}
                </span>
                <Badge variant={img.isActive !== false ? 'success' : 'neutral'} size="sm">
                  {img.isActive !== false ? 'Active' : 'Hidden'}
                </Badge>
              </div>
              <div className="absolute bottom-2 right-2 bg-slate-900/80 text-white text-[10px] px-2 py-0.5 rounded font-mono font-bold">
                Order: {img.displayOrder}
              </div>
            </div>

            <div className="p-4 space-y-2">
              <h4 className="font-bold text-slate-900 text-sm leading-snug">{img.title}</h4>
              <p className="text-[11px] text-slate-400 font-mono truncate">{img.imageUrl}</p>
            </div>

            <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Button variant="secondary" size="sm" onClick={() => openEditModal(img)} leftIcon={<Edit2 className="w-3.5 h-3.5" />}>
                  Edit
                </Button>
                <button
                  onClick={() => toggleGalleryActiveStatus(img)}
                  className={`p-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1 transition-colors ${
                    img.isActive !== false
                      ? 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'
                      : 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                  }`}
                >
                  {img.isActive !== false ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>{img.isActive !== false ? 'Hide' : 'Show'}</span>
                </button>
              </div>

              <button
                onClick={() => handleDelete(img.id)}
                className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg"
                title="Delete Photo"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingItem ? 'Edit Photo' : 'Add Hospital Photo'}>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 text-xs sm:text-sm">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Image Title *</label>
            <input
              type="text"
              {...register('title', { required: true })}
              placeholder="e.g. Inpatient Ward Suite"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-700 font-bold"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Category *</label>
              <select {...register('category', { required: true })} className="w-full px-3.5 py-2 rounded-xl border border-slate-300">
                <option value="Hospital">Hospital</option>
                <option value="Doctors">Doctors</option>
                <option value="Facilities">Facilities</option>
                <option value="Treatment / Care">Treatment / Care</option>
                <option value="Other">Other</option>
              </select>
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
            label="Hospital Image File or URL"
            value={imageUrlValue}
            onChange={(url) => setValue('imageUrl', url, { shouldDirty: true })}
            placeholder="https://..."
            helpText="Upload file or paste direct ImageKit CDN / Unsplash URL."
          />

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Accessible Alt Text</label>
            <input
              type="text"
              {...register('altText')}
              placeholder="Descriptive explanation for screen readers"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-700"
            />
          </div>

          <div className="flex items-center gap-4 pt-1 border-t border-slate-100">
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-800 cursor-pointer">
              <input type="checkbox" {...register('isActive')} className="rounded text-brand-700" />
              <span>Active (Show in public gallery)</span>
            </label>

            <label className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
              <input type="checkbox" {...register('isDemoPlaceholder')} />
              <span>Mark as demo placeholder</span>
            </label>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
            <Button type="button" variant="secondary" size="sm" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              Save Photo
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
