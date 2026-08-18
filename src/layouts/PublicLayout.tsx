import React from 'react';
import { Outlet } from 'react-router-dom';
import { TopBar } from '../components/layout/TopBar';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { MobileActionBar } from '../components/layout/MobileActionBar';
import { WhatsAppButton } from '../components/layout/WhatsAppButton';

export const PublicLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 antialiased font-sans">
      {/* Skip to Content for WCAG Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-50 px-4 py-2 bg-brand-700 text-white rounded-lg font-bold shadow-lg"
      >
        Skip to main content
      </a>

      <TopBar />
      <Navbar />

      <div className="flex-1">
        <Outlet />
      </div>

      <Footer />

      {/* Floating & Mobile Action Elements */}
      <WhatsAppButton />
      <MobileActionBar />
    </div>
  );
};
