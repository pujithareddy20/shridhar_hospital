import React from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../components/layout/SEOHead';
import { Button } from '../components/common/Button';
import { Home, ArrowLeft } from 'lucide-react';

export const NotFound: React.FC = () => {
  return (
    <>
      <SEOHead title="Page Not Found" />
      <main id="main-content" className="py-20 bg-slate-50 flex items-center justify-center min-h-[60vh]">
        <div className="max-w-md mx-auto text-center px-4 space-y-6">
          <div className="text-7xl font-black font-heading text-brand-700">404</div>
          <h1 className="text-2xl sm:text-3xl font-bold font-heading text-slate-900">
            Page Not Found
          </h1>
          <p className="text-slate-600 text-sm">
            The page you are looking for might have been moved or does not exist. Please return to the hospital homepage or contact us directly.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link to="/">
              <Button variant="primary" size="md" leftIcon={<Home className="w-4 h-4" />}>
                Go to Homepage
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="secondary" size="md" leftIcon={<ArrowLeft className="w-4 h-4" />}>
                Contact Hospital
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </>
  );
};
