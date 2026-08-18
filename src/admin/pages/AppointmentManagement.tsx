import React, { useState, useEffect } from 'react';
import {
  Calendar,
  Search,
  Filter,
  Trash2,
  Phone,
  Mail,
  Clock,
  Eye,
  CheckCircle,
  XCircle,
  AlertTriangle,
  RefreshCw,
} from 'lucide-react';
import { DataService } from '../../services/dataService';
import { Appointment, AppointmentStatus } from '../../types';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { useToast } from '../../context/ToastContext';
import { LoadingState } from '../../components/common/LoadingState';

export const AppointmentManagement: React.FC = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const toast = useToast();

  const loadAppointments = async () => {
    setLoading(true);
    try {
      const data = await DataService.getAppointments();
      setAppointments(data);
    } catch (e) {
      console.error(e);
      toast.error('Failed to load appointments');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAppointments();
  }, []);

  const handleStatusUpdate = async (id: string, newStatus: AppointmentStatus, notes?: string) => {
    try {
      await DataService.updateAppointmentStatus(id, newStatus, notes);
      toast.success(`Appointment status updated to ${newStatus}`);
      if (selectedAppointment && selectedAppointment.id === id) {
        setSelectedAppointment({ ...selectedAppointment, status: newStatus, adminNotes: notes });
      }
      loadAppointments();
    } catch (e) {
      console.error(e);
      toast.error('Failed to update status');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await DataService.deleteAppointment(id);
      toast.success('Appointment deleted successfully');
      setDeleteConfirmId(null);
      if (selectedAppointment?.id === id) setSelectedAppointment(null);
      loadAppointments();
    } catch (e) {
      console.error(e);
      toast.error('Failed to delete appointment');
    }
  };

  const filteredAppointments = appointments.filter((apt) => {
    const matchesSearch =
      apt.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.mobileNumber.includes(searchQuery) ||
      apt.referenceCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.department.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'All' || apt.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-700">
            Patient Scheduling
          </span>
          <h1 className="text-2xl font-bold font-heading text-slate-900 mt-0.5">
            Appointment Management
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm">
            View, verify, update status, and manage all patient booking requests.
          </p>
        </div>

        <Button
          variant="secondary"
          size="sm"
          onClick={loadAppointments}
          leftIcon={<RefreshCw className="w-4 h-4 text-teal-700" />}
        >
          Refresh List
        </Button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search patient, phone, ref..."
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm focus:ring-2 focus:ring-brand-700"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
          <Filter className="w-4 h-4 text-slate-400 shrink-0" />
          {['All', 'Pending', 'Confirmed', 'Completed', 'Cancelled'].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors shrink-0 ${
                statusFilter === status
                  ? 'bg-brand-700 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Main Table */}
      {loading ? (
        <LoadingState message="Fetching appointment records..." />
      ) : (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
                <tr>
                  <th className="py-3.5 px-4 font-semibold">Ref / Patient</th>
                  <th className="py-3.5 px-4 font-semibold">Department</th>
                  <th className="py-3.5 px-4 font-semibold">Requested Date & Slot</th>
                  <th className="py-3.5 px-4 font-semibold">Status</th>
                  <th className="py-3.5 px-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredAppointments.map((apt) => (
                  <tr key={apt.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3.5 px-4">
                      <span className="font-mono text-[11px] font-bold text-slate-400 block">
                        {apt.referenceCode}
                      </span>
                      <div className="font-bold text-slate-900 text-sm">{apt.fullName}</div>
                      <a href={`tel:${apt.mobileNumber}`} className="text-xs text-teal-700 hover:underline inline-flex items-center gap-1 mt-0.5">
                        <Phone className="w-3 h-3" />
                        <span>{apt.mobileNumber}</span>
                      </a>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="px-2.5 py-1 rounded-lg bg-teal-50 text-teal-800 font-medium text-xs">
                        {apt.department}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-slate-700">
                      <div className="font-medium">{apt.preferredDate}</div>
                      <div className="text-xs text-slate-400">{apt.preferredTime}</div>
                    </td>

                    <td className="py-3.5 px-4">
                      <select
                        value={apt.status}
                        onChange={(e) => handleStatusUpdate(apt.id, e.target.value as AppointmentStatus)}
                        className={`text-xs font-semibold px-2.5 py-1.5 rounded-lg border focus:ring-2 focus:ring-brand-700 ${
                          apt.status === 'Confirmed'
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                            : apt.status === 'Pending'
                            ? 'bg-amber-50 text-amber-800 border-amber-300'
                            : apt.status === 'Completed'
                            ? 'bg-sky-50 text-sky-800 border-sky-300'
                            : 'bg-rose-50 text-rose-800 border-rose-300'
                        }`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>

                    <td className="py-3.5 px-4 text-right space-x-2">
                      <button
                        onClick={() => setSelectedAppointment(apt)}
                        className="p-1.5 text-slate-600 hover:text-brand-700 hover:bg-slate-100 rounded-lg transition-colors"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setDeleteConfirmId(apt.id)}
                        className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete Request"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredAppointments.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-12 text-center text-slate-500 text-sm">
                      No matching appointment requests found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Appointment Detail Modal */}
      <Modal
        isOpen={Boolean(selectedAppointment)}
        onClose={() => setSelectedAppointment(null)}
        title="Appointment Request Details"
        maxWidth="lg"
      >
        {selectedAppointment && (
          <div className="space-y-5 text-sm">
            <div className="flex justify-between items-center bg-slate-50 p-3.5 rounded-xl border border-slate-200">
              <div>
                <span className="text-xs text-slate-500 block">Reference ID</span>
                <span className="font-mono font-bold text-slate-900">{selectedAppointment.referenceCode}</span>
              </div>
              <Badge
                variant={
                  selectedAppointment.status === 'Confirmed'
                    ? 'success'
                    : selectedAppointment.status === 'Pending'
                    ? 'pending'
                    : 'neutral'
                }
              >
                {selectedAppointment.status}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-xs text-slate-500 block">Patient Name</span>
                <span className="font-bold text-slate-900">{selectedAppointment.fullName}</span>
              </div>
              <div>
                <span className="text-xs text-slate-500 block">Mobile Number</span>
                <a href={`tel:${selectedAppointment.mobileNumber}`} className="font-bold text-teal-700 hover:underline">
                  {selectedAppointment.mobileNumber}
                </a>
              </div>
              <div>
                <span className="text-xs text-slate-500 block">Department</span>
                <span className="font-medium text-slate-800">{selectedAppointment.department}</span>
              </div>
              <div>
                <span className="text-xs text-slate-500 block">Email</span>
                <span className="text-slate-700">{selectedAppointment.email || 'Not provided'}</span>
              </div>
              <div>
                <span className="text-xs text-slate-500 block">Preferred Date</span>
                <span className="text-slate-800 font-medium">{selectedAppointment.preferredDate}</span>
              </div>
              <div>
                <span className="text-xs text-slate-500 block">Preferred Slot</span>
                <span className="text-slate-800">{selectedAppointment.preferredTime}</span>
              </div>
            </div>

            {selectedAppointment.message && (
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-xs font-semibold text-slate-500 block mb-1">Patient Reason / Notes:</span>
                <p className="text-slate-700 text-xs sm:text-sm">{selectedAppointment.message}</p>
              </div>
            )}

            <div className="flex gap-2 justify-end pt-3 border-t border-slate-100">
              <a href={`tel:${selectedAppointment.mobileNumber}`}>
                <Button variant="primary" size="sm" leftIcon={<Phone className="w-4 h-4" />}>
                  Call Patient
                </Button>
              </a>
              <Button variant="outline" size="sm" onClick={() => setSelectedAppointment(null)}>
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={Boolean(deleteConfirmId)}
        onClose={() => setDeleteConfirmId(null)}
        title="Confirm Deletion"
        maxWidth="sm"
      >
        <div className="space-y-4 text-center">
          <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <p className="text-slate-600 text-sm">
            Are you sure you want to permanently delete this appointment request?
          </p>
          <div className="flex gap-3 justify-center pt-2">
            <Button variant="danger" size="sm" onClick={() => deleteConfirmId && handleDelete(deleteConfirmId)}>
              Yes, Delete
            </Button>
            <Button variant="secondary" size="sm" onClick={() => setDeleteConfirmId(null)}>
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
