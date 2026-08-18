import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { PublicLayout } from '../layouts/PublicLayout';
import { AdminLayout } from '../admin/components/AdminLayout';
import { ProtectedRoute } from './ProtectedRoute';
import { ScrollToTop } from '../components/common/ScrollToTop';
import { LoadingState } from '../components/common/LoadingState';

// Public Pages (Lazy Loaded for Speed & Code Splitting)
const Home = lazy(() => import('../pages/Home').then((m) => ({ default: m.Home })));
const About = lazy(() => import('../pages/About').then((m) => ({ default: m.About })));
const Specialities = lazy(() => import('../pages/Specialities').then((m) => ({ default: m.Specialities })));
const SpecialtyDetail = lazy(() => import('../pages/SpecialtyDetail').then((m) => ({ default: m.SpecialtyDetail })));
const Doctors = lazy(() => import('../pages/Doctors').then((m) => ({ default: m.Doctors })));
const Appointment = lazy(() => import('../pages/Appointment').then((m) => ({ default: m.Appointment })));
const Gallery = lazy(() => import('../pages/Gallery').then((m) => ({ default: m.Gallery })));
const Reviews = lazy(() => import('../pages/Reviews').then((m) => ({ default: m.Reviews })));
const FAQ = lazy(() => import('../pages/FAQ').then((m) => ({ default: m.FAQ })));
const Contact = lazy(() => import('../pages/Contact').then((m) => ({ default: m.Contact })));
const Location = lazy(() => import('../pages/Location').then((m) => ({ default: m.Location })));
const NotFound = lazy(() => import('../pages/NotFound').then((m) => ({ default: m.NotFound })));

// Admin Pages (Lazy Loaded)
const AdminLogin = lazy(() => import('../admin/pages/AdminLogin').then((m) => ({ default: m.AdminLogin })));
const DashboardHome = lazy(() => import('../admin/pages/DashboardHome').then((m) => ({ default: m.DashboardHome })));
const HomepageCMS = lazy(() => import('../admin/pages/HomepageCMS').then((m) => ({ default: m.HomepageCMS })));
const AppointmentManagement = lazy(() => import('../admin/pages/AppointmentManagement').then((m) => ({ default: m.AppointmentManagement })));
const EnquiryManagement = lazy(() => import('../admin/pages/EnquiryManagement').then((m) => ({ default: m.EnquiryManagement })));
const DoctorManagement = lazy(() => import('../admin/pages/DoctorManagement').then((m) => ({ default: m.DoctorManagement })));
const ServiceManagement = lazy(() => import('../admin/pages/ServiceManagement').then((m) => ({ default: m.ServiceManagement })));
const GalleryManagement = lazy(() => import('../admin/pages/GalleryManagement').then((m) => ({ default: m.GalleryManagement })));
const TestimonialManagement = lazy(() => import('../admin/pages/TestimonialManagement').then((m) => ({ default: m.TestimonialManagement })));
const FAQManagement = lazy(() => import('../admin/pages/FAQManagement').then((m) => ({ default: m.FAQManagement })));
const HospitalSettings = lazy(() => import('../admin/pages/HospitalSettings').then((m) => ({ default: m.HospitalSettings })));

export const AppRoutes: React.FC = () => {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<LoadingState message="Loading hospital page..." minHeight="min-h-screen" />}>
        <Routes>
          {/* Public Website Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/specialities" element={<Specialities />} />
            <Route path="/specialities/:slug" element={<SpecialtyDetail />} />
            <Route path="/services" element={<Navigate to="/specialities" replace />} />
            <Route path="/doctors" element={<Doctors />} />
            <Route path="/appointment" element={<Appointment />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/location" element={<Location />} />
            <Route path="*" element={<NotFound />} />
          </Route>

          {/* Admin Authentication Route */}
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Protected Admin Workspace Routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<DashboardHome />} />
            <Route path="homepage" element={<HomepageCMS />} />
            <Route path="appointments" element={<AppointmentManagement />} />
            <Route path="enquiries" element={<EnquiryManagement />} />
            <Route path="doctors" element={<DoctorManagement />} />
            <Route path="services" element={<ServiceManagement />} />
            <Route path="gallery" element={<GalleryManagement />} />
            <Route path="testimonials" element={<TestimonialManagement />} />
            <Route path="faq" element={<FAQManagement />} />
            <Route path="settings" element={<HospitalSettings />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  );
};
