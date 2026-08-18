import React, { useState, useEffect } from 'react';
import { MessageSquare, Search, Trash2, Phone, Mail, CheckCircle2, Clock, RefreshCw } from 'lucide-react';
import { DataService } from '../../services/dataService';
import { ContactEnquiry, EnquiryStatus } from '../../types';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { useToast } from '../../context/ToastContext';
import { LoadingState } from '../../components/common/LoadingState';

export const EnquiryManagement: React.FC = () => {
  const [enquiries, setEnquiries] = useState<ContactEnquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const toast = useToast();

  const loadEnquiries = async () => {
    setLoading(true);
    try {
      const data = await DataService.getEnquiries();
      setEnquiries(data);
    } catch (e) {
      console.error(e);
      toast.error('Failed to load enquiries');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEnquiries();
  }, []);

  const handleStatusToggle = async (id: string, current: EnquiryStatus) => {
    const next: EnquiryStatus = current === 'Pending' ? 'Handled' : 'Pending';
    await DataService.updateEnquiryStatus(id, next);
    toast.success(`Enquiry marked as ${next}`);
    loadEnquiries();
  };

  const handleDelete = async (id: string) => {
    await DataService.deleteEnquiry(id);
    toast.success('Enquiry deleted');
    loadEnquiries();
  };

  const filtered = enquiries.filter(
    (e) =>
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.mobile.includes(search) ||
      e.message.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-700">
            Visitor Inquiries
          </span>
          <h1 className="text-2xl font-bold font-heading text-slate-900 mt-0.5">
            Contact Enquiry Management
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm">
            Manage customer and patient questions sent through the website contact forms.
          </p>
        </div>

        <Button
          variant="secondary"
          size="sm"
          onClick={loadEnquiries}
          leftIcon={<RefreshCw className="w-4 h-4 text-teal-700" />}
        >
          Refresh
        </Button>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="relative max-w-sm">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search enquiries by name, phone, message..."
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm focus:ring-2 focus:ring-brand-700"
          />
        </div>
      </div>

      {loading ? (
        <LoadingState message="Fetching enquiries..." />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((enq) => (
            <div
              key={enq.id}
              className={`bg-white rounded-3xl border p-6 shadow-sm space-y-4 transition-all ${
                enq.status === 'Handled' ? 'border-slate-200 opacity-90' : 'border-teal-300 ring-1 ring-teal-100'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-bold text-slate-900 text-base">{enq.name}</h3>
                  <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                    <a href={`tel:${enq.mobile}`} className="text-teal-700 font-semibold hover:underline flex items-center gap-1">
                      <Phone className="w-3 h-3" />
                      <span>{enq.mobile}</span>
                    </a>
                    {enq.email && (
                      <span className="flex items-center gap-1">
                        <Mail className="w-3 h-3" />
                        <span>{enq.email}</span>
                      </span>
                    )}
                  </div>
                </div>
                <Badge variant={enq.status === 'Handled' ? 'success' : 'pending'}>
                  {enq.status}
                </Badge>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 text-xs sm:text-sm text-slate-700 leading-relaxed">
                "{enq.message}"
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <span className="text-[11px] text-slate-400">
                  Received: {new Date(enq.createdAt).toLocaleDateString()}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleStatusToggle(enq.id, enq.status)}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors"
                  >
                    Mark as {enq.status === 'Pending' ? 'Handled' : 'Pending'}
                  </button>
                  <button
                    onClick={() => handleDelete(enq.id)}
                    className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg"
                    title="Delete Enquiry"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="col-span-2 py-12 text-center bg-white rounded-3xl border border-slate-200 p-6 text-slate-500 text-sm">
              No enquiries matching the criteria.
            </div>
          )}
        </div>
      )}
    </div>
  );
};
