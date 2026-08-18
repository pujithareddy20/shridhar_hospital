import React, { useState, useEffect } from 'react';
import { HelpCircle, Plus, Edit2, Trash2, CheckCircle2 } from 'lucide-react';
import { DataService } from '../../services/dataService';
import { FAQItem } from '../../types';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { Badge } from '../../components/common/Badge';
import { useToast } from '../../context/ToastContext';
import { useHospital } from '../../context/HospitalContext';
import { useForm } from 'react-hook-form';

export const FAQManagement: React.FC = () => {
  const [faqs, setFaqs] = useState<FAQItem[]>([]);
  const [editingFaq, setEditingFaq] = useState<FAQItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toast = useToast();
  const { refreshData } = useHospital();

  const { register, handleSubmit, reset } = useForm<FAQItem>();

  const loadFaqs = async () => {
    const data = await DataService.getFAQs();
    setFaqs(data);
  };

  useEffect(() => {
    loadFaqs();
  }, []);

  const openAddModal = () => {
    setEditingFaq(null);
    reset({
      id: 'faq-' + Date.now(),
      question: '',
      answer: '',
      category: 'General',
      displayOrder: faqs.length + 1,
      published: true,
      isConfirmed: true,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (item: FAQItem) => {
    setEditingFaq(item);
    reset(item);
    setIsModalOpen(true);
  };

  const onSubmit = async (data: FAQItem) => {
    try {
      await DataService.saveFAQ({
        ...data,
        displayOrder: Number(data.displayOrder) || 1,
        published: Boolean(data.published),
        isConfirmed: Boolean(data.isConfirmed),
      });
      toast.success(editingFaq ? 'FAQ updated' : 'New FAQ added');
      setIsModalOpen(false);
      await refreshData();
      loadFaqs();
    } catch (e) {
      console.error(e);
      toast.error('Failed to save FAQ');
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Delete this question?')) {
      await DataService.deleteFAQ(id);
      toast.success('FAQ deleted');
      await refreshData();
      loadFaqs();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-700">
            Patient Questions
          </span>
          <h1 className="text-2xl font-bold font-heading text-slate-900 mt-0.5">
            FAQ Management
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm">
            Create, edit, and organize frequently asked patient questions and hospital answers.
          </p>
        </div>

        <Button variant="primary" size="sm" onClick={openAddModal} leftIcon={<Plus className="w-4 h-4" />}>
          Add New FAQ
        </Button>
      </div>

      <div className="space-y-4">
        {faqs.map((faq) => (
          <div
            key={faq.id}
            className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="space-y-1 max-w-3xl">
              <div className="flex items-center gap-2">
                <Badge variant={faq.published ? 'success' : 'neutral'} size="sm">
                  {faq.published ? 'Published' : 'Draft'}
                </Badge>
                <span className="text-xs font-semibold text-brand-700 bg-teal-50 px-2.5 py-0.5 rounded-md">
                  {faq.category}
                </span>
                <span className="text-xs text-slate-400">Order: {faq.displayOrder}</span>
              </div>
              <h3 className="font-bold text-slate-900 text-base">{faq.question}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Button variant="secondary" size="sm" onClick={() => openEditModal(faq)} leftIcon={<Edit2 className="w-3.5 h-3.5" />}>
                Edit
              </Button>
              <button
                onClick={() => handleDelete(faq.id)}
                className="p-2 text-slate-400 hover:text-red-600 rounded-lg"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingFaq ? 'Edit FAQ' : 'Add FAQ'}>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 text-xs sm:text-sm">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Question *</label>
            <input
              type="text"
              {...register('question', { required: true })}
              placeholder="e.g. What are the hospital timings?"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-700"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Answer *</label>
            <textarea
              rows={4}
              {...register('answer', { required: true })}
              placeholder="Enter verified answer..."
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-700"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Category</label>
              <input
                type="text"
                {...register('category')}
                placeholder="e.g. Timings & Availability"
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

          <div className="flex items-center gap-4 pt-1">
            <label className="flex items-center gap-2 text-xs text-slate-700">
              <input type="checkbox" {...register('published')} />
              <span>Published on website</span>
            </label>
            <label className="flex items-center gap-2 text-xs text-slate-700">
              <input type="checkbox" {...register('isConfirmed')} />
              <span>Hospital confirmed fact</span>
            </label>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
            <Button type="button" variant="secondary" size="sm" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              Save FAQ
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
