import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  MessageSquare,
  Users,
  Briefcase,
  Image,
  Star,
  Clock,
  ArrowUpRight,
  CheckCircle,
  AlertCircle,
  Eye,
  Settings,
} from 'lucide-react';
import { DataService } from '../../services/dataService';
import { Appointment, ContactEnquiry, DashboardStats, AppointmentStatus } from '../../types';
import { StatCard } from '../../components/cards/StatCard';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { useToast } from '../../context/ToastContext';
import { LoadingState } from '../../components/common/LoadingState';

export const DashboardHome: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentAppointments, setRecentAppointments] = useState<Appointment[]>([]);
  const [recentEnquiries, setRecentEnquiries] = useState<ContactEnquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const toast = useToast();

  const loadDashboard = async () => {
    try {
      const [dashStats, appointments, enquiries] = await Promise.all([
        DataService.getDashboardStats(),
        DataService.getAppointments(),
        DataService.getEnquiries(),
      ]);
      setStats(dashStats);
      setRecentAppointments(appointments.slice(0, 5));
      setRecentEnquiries(enquiries.slice(0, 4));
    } catch (e) {
      console.error('Error loading dashboard stats', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const handleQuickStatusChange = async (id: string, newStatus: AppointmentStatus) => {
    await DataService.updateAppointmentStatus(id, newStatus);
    toast.success(`Appointment marked as ${newStatus}`);
    loadDashboard();
  };

  if (loading || !stats) {
    return <LoadingState message="Loading hospital administrative metrics..." />;
  }

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-700">
            Hospital Overview
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold font-heading text-slate-900 mt-0.5">
            Admin Dashboard
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-1">
            Real-time management for Sridhar Multi Speciality Hospital, Santosh Nagar.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link to="/admin/appointments">
            <Button variant="primary" size="sm" leftIcon={<Calendar className="w-4 h-4" />}>
              All Appointments
            </Button>
          </Link>
          <Link to="/admin/settings">
            <Button variant="secondary" size="sm" leftIcon={<Settings className="w-4 h-4 text-slate-600" />}>
              Hospital Settings
            </Button>
          </Link>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title="Total Appointments"
          value={stats.totalAppointments}
          subtitle={`${stats.pendingAppointments} awaiting staff confirmation`}
          icon={<Calendar className="w-6 h-6" />}
          variant="teal"
        />

        <StatCard
          title="Patient Enquiries"
          value={stats.totalEnquiries}
          subtitle={`${stats.pendingEnquiries} active pending inquiries`}
          icon={<MessageSquare className="w-6 h-6" />}
          variant="blue"
        />

        <StatCard
          title="Hospital Doctors"
          value={stats.totalDoctors}
          subtitle="Identified practicing physicians"
          icon={<Users className="w-6 h-6" />}
          variant="amber"
        />

        <StatCard
          title="Public Google Rating"
          value={`${stats.googleRating}★`}
          subtitle={`From ${stats.googleReviews} Google reviews`}
          icon={<Star className="w-6 h-6" />}
          variant="slate"
        />
      </div>

      {/* Recent Appointments & Quick Actions Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Recent Appointments Table */}
        <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold font-heading text-slate-900">
                Recent Appointment Requests
              </h2>
              <p className="text-xs text-slate-500">
                Latest patient submissions awaiting confirmation
              </p>
            </div>
            <Link
              to="/admin/appointments"
              className="text-xs font-semibold text-brand-700 hover:underline flex items-center gap-1"
            >
              <span>Manage All</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4 font-semibold">Patient</th>
                  <th className="py-3 px-4 font-semibold">Department</th>
                  <th className="py-3 px-4 font-semibold">Preferred Slot</th>
                  <th className="py-3 px-4 font-semibold">Status</th>
                  <th className="py-3 px-4 font-semibold text-right">Quick Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentAppointments.map((apt) => (
                  <tr key={apt.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-900">{apt.fullName}</div>
                      <a href={`tel:${apt.mobileNumber}`} className="text-xs text-teal-700 hover:underline">
                        {apt.mobileNumber}
                      </a>
                    </td>
                    <td className="py-3 px-4 text-slate-700 font-medium">
                      {apt.department}
                    </td>
                    <td className="py-3 px-4 text-slate-600 text-xs">
                      <div>{apt.preferredDate}</div>
                      <div className="text-[11px] text-slate-400">{apt.preferredTime}</div>
                    </td>
                    <td className="py-3 px-4">
                      <Badge
                        variant={
                          apt.status === 'Confirmed'
                            ? 'success'
                            : apt.status === 'Pending'
                            ? 'pending'
                            : apt.status === 'Completed'
                            ? 'info'
                            : 'danger'
                        }
                        size="sm"
                      >
                        {apt.status}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 text-right">
                      {apt.status === 'Pending' ? (
                        <button
                          onClick={() => handleQuickStatusChange(apt.id, 'Confirmed')}
                          className="px-2.5 py-1 rounded-lg bg-teal-50 text-teal-800 hover:bg-teal-100 text-xs font-semibold transition-colors"
                        >
                          Confirm
                        </button>
                      ) : (
                        <Link
                          to="/admin/appointments"
                          className="text-xs text-slate-400 hover:text-slate-700"
                        >
                          Details
                        </Link>
                      )}
                    </td>
                  </tr>
                ))}

                {recentAppointments.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-slate-500 text-xs">
                      No appointment requests recorded yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: Quick Shortcuts & Recent Enquiries */}
        <div className="lg:col-span-4 space-y-6">
          {/* Quick Admin Actions */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-3">
            <h3 className="font-bold font-heading text-slate-900 text-base">
              Quick Admin Actions
            </h3>
            <div className="grid grid-cols-1 gap-2">
              <Link to="/admin/doctors" className="block">
                <Button variant="secondary" size="sm" className="w-full justify-start text-xs" leftIcon={<Users className="w-4 h-4 text-teal-700" />}>
                  Manage Doctor Profiles
                </Button>
              </Link>
              <Link to="/admin/services" className="block">
                <Button variant="secondary" size="sm" className="w-full justify-start text-xs" leftIcon={<Briefcase className="w-4 h-4 text-teal-700" />}>
                  Manage Hospital Services
                </Button>
              </Link>
              <Link to="/admin/gallery" className="block">
                <Button variant="secondary" size="sm" className="w-full justify-start text-xs" leftIcon={<Image className="w-4 h-4 text-teal-700" />}>
                  Upload Gallery Photos
                </Button>
              </Link>
              <Link to="/admin/faq" className="block">
                <Button variant="secondary" size="sm" className="w-full justify-start text-xs" leftIcon={<Star className="w-4 h-4 text-teal-700" />}>
                  Edit Patient FAQs
                </Button>
              </Link>
            </div>
          </div>

          {/* Recent Enquiries Box */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold font-heading text-slate-900 text-base">
                Recent Enquiries
              </h3>
              <Link to="/admin/enquiries" className="text-xs text-brand-700 font-semibold hover:underline">
                View All
              </Link>
            </div>

            <div className="space-y-3">
              {recentEnquiries.map((enq) => (
                <div key={enq.id} className="p-3 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-900">{enq.name}</span>
                    <Badge variant={enq.status === 'Handled' ? 'success' : 'pending'} size="sm">
                      {enq.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {enq.message}
                  </p>
                  <div className="text-[10px] text-slate-400 pt-1">
                    Phone: <a href={`tel:${enq.mobile}`} className="text-teal-700 hover:underline">{enq.mobile}</a>
                  </div>
                </div>
              ))}

              {recentEnquiries.length === 0 && (
                <p className="text-xs text-slate-500 text-center py-4">No recent enquiries.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
