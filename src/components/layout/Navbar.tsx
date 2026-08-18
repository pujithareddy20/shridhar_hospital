import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Calendar, PlusCircle } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { Button } from '../common/Button';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { info } = useHospital();
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Specialities', path: '/specialities' },
    { name: 'Services', path: '/specialities#services' },
    { name: 'Doctors', path: '/doctors' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Reviews', path: '/reviews' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Location', path: '/location' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-slate-200'
          : 'bg-white border-b border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Hospital Name */}
          <Link
            to="/"
            className="flex items-center gap-3 group focus-visible:ring-2 focus-visible:ring-brand-700 rounded-lg p-1"
            aria-label="Sridhar Multi Speciality Hospital Home"
          >
            <div className="w-11 h-11 rounded-xl bg-brand-700 text-white flex items-center justify-center shadow-md group-hover:bg-brand-800 transition-colors">
              <PlusCircle className="w-7 h-7" />
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-bold text-lg sm:text-xl text-slate-900 leading-tight group-hover:text-brand-700 transition-colors">
                SRIDHAR
              </span>
              <span className="text-[11px] sm:text-xs font-semibold text-brand-700 tracking-wider uppercase">
                Multi Speciality Hospital
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-brand-700 bg-teal-50 font-semibold'
                      : 'text-slate-600 hover:text-brand-700 hover:bg-slate-50'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Right Action CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <a href={`tel:${info.phoneRaw}`}>
              <Button
                variant="secondary"
                size="sm"
                leftIcon={<Phone className="w-4 h-4 text-teal-700" />}
              >
                Call Now
              </Button>
            </a>

            <Link to="/appointment">
              <Button
                variant="primary"
                size="sm"
                leftIcon={<Calendar className="w-4 h-4" />}
              >
                Book Appointment
              </Button>
            </Link>
          </div>

          {/* Mobile Hamburger Toggle Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link to="/appointment" className="sm:hidden">
              <Button variant="primary" size="sm" className="px-3 text-xs">
                Book
              </Button>
            </Link>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-lg text-slate-700 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-brand-700 transition-colors"
              aria-expanded={isOpen}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-3 shadow-xl">
          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-xl text-base font-medium transition-colors flex items-center justify-between ${
                    isActive
                      ? 'bg-teal-50 text-brand-700 font-semibold'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`
                }
              >
                <span>{link.name}</span>
              </NavLink>
            ))}
          </nav>

          <div className="pt-4 border-t border-slate-100 flex flex-col gap-2.5">
            <Link to="/appointment" className="w-full">
              <Button variant="primary" size="md" className="w-full" leftIcon={<Calendar className="w-5 h-5" />}>
                Book Appointment
              </Button>
            </Link>

            <a href={`tel:${info.phoneRaw}`} className="w-full">
              <Button variant="secondary" size="md" className="w-full" leftIcon={<Phone className="w-5 h-5 text-teal-700" />}>
                Call {info.phone}
              </Button>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
