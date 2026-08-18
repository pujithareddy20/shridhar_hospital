import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../components/layout/SEOHead';
import { SectionHeading } from '../components/common/SectionHeading';
import { useHospital } from '../context/HospitalContext';
import { HelpCircle, ChevronDown, Search, Phone, Calendar } from 'lucide-react';
import { Button } from '../components/common/Button';

export const FAQ: React.FC = () => {
  const { faqs, info } = useHospital();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id || null);

  const categories = ['All', ...Array.from(new Set(faqs.map((f) => f.category)))];

  const filteredFaqs = faqs
    .filter((f) => f.published)
    .filter(
      (f) =>
        (selectedCategory === 'All' || f.category === selectedCategory) &&
        (f.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
          f.answer.toLowerCase().includes(searchQuery.toLowerCase()))
    );

  const toggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <>
      <SEOHead
        title="Frequently Asked Questions (FAQ)"
        description="Find answers to common questions regarding doctor consultations, timings, location, and facilities at Sridhar Multi Speciality Hospital."
        canonicalPath="/faq"
      />
      <main id="main-content" className="py-12 sm:py-16 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeading
            badge="Help & Guidance"
            title="Frequently Asked Questions"
            subtitle="Verified factual answers regarding hospital timings, appointment requests, location, and departments."
          />

          {/* Search & Category Filter */}
          <div className="space-y-4">
            <div className="relative">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search patient questions (e.g. timings, appointment, doctors)..."
                className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-slate-300 bg-white text-sm sm:text-base focus:ring-2 focus:ring-brand-700 shadow-xs transition-colors"
              />
            </div>

            {categories.length > 2 && (
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      selectedCategory === cat
                        ? 'bg-brand-700 text-white'
                        : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* FAQ Accordion List */}
          <div className="space-y-4">
            {filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                    isOpen
                      ? 'border-brand-600/50 bg-teal-50/20 shadow-sm'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <button
                    onClick={() => toggle(faq.id)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus-visible:ring-2 focus-visible:ring-brand-700"
                    aria-expanded={isOpen}
                  >
                    <span className="font-heading font-semibold text-base sm:text-lg text-slate-900 flex items-start gap-3">
                      <HelpCircle className="w-5 h-5 text-brand-700 shrink-0 mt-0.5" />
                      <span>{faq.question}</span>
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-brand-700' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-6 sm:px-6 text-slate-700 text-sm sm:text-base leading-relaxed border-t border-slate-100 pt-4 space-y-2">
                      <p>{faq.answer}</p>
                      {!faq.isConfirmed && (
                        <p className="text-xs text-amber-700 italic">
                          Please contact the hospital at {info.phone} for the latest confirmation.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}

            {filteredFaqs.length === 0 && (
              <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
                <p className="text-slate-600 font-medium">No matching questions found.</p>
                <Button variant="outline" size="sm" onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}>
                  Clear Search Filter
                </Button>
              </div>
            )}
          </div>

          {/* Need help bottom banner */}
          <div className="bg-white rounded-3xl border border-slate-200 p-8 text-center space-y-4 shadow-sm">
            <h3 className="text-xl font-bold font-heading text-slate-900">
              Have a question not listed here?
            </h3>
            <p className="text-slate-600 text-sm max-w-md mx-auto">
              Our front desk staff in Santosh Nagar is available to assist you with consultation timings and hospital directions.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <a href={`tel:${info.phoneRaw}`}>
                <Button variant="primary" size="md" leftIcon={<Phone className="w-4 h-4" />}>
                  Call {info.phone}
                </Button>
              </a>
              <Link to="/appointment">
                <Button variant="secondary" size="md" leftIcon={<Calendar className="w-4 h-4 text-teal-700" />}>
                  Request Appointment
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};
