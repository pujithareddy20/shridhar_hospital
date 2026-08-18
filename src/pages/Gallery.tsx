import React, { useState } from 'react';
import { SEOHead } from '../components/layout/SEOHead';
import { SectionHeading } from '../components/common/SectionHeading';
import { useHospital } from '../context/HospitalContext';
import { Lightbox } from '../components/common/Lightbox';
import { GalleryCategory, GalleryItem } from '../types';
import { Image, Maximize2, ShieldAlert } from 'lucide-react';

export const Gallery: React.FC = () => {
  const { gallery } = useHospital();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = ['All', 'Hospital', 'Doctors', 'Facilities', 'Treatment / Care'];

  const filteredItems =
    selectedCategory === 'All'
      ? gallery
      : gallery.filter((item) => item.category === selectedCategory);

  const openLightbox = (item: GalleryItem) => {
    const idx = filteredItems.findIndex((g) => g.id === item.id);
    if (idx >= 0) setLightboxIndex(idx);
  };

  return (
    <>
      <SEOHead
        title="Hospital Photo Gallery"
        description="Browse the photo gallery of Sridhar Multi Speciality Hospital, Santosh Nagar. Concept gallery preview."
        canonicalPath="/gallery"
      />
      <main id="main-content" className="py-12 sm:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Header */}
          <SectionHeading
            badge="Hospital Facility"
            title="Hospital Gallery & Concept Previews"
            subtitle="Visual preview of hospital facilities and patient care environments. Actual hospital photography will be added after proposal approval."
          />

          {/* Category Filter Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 focus-visible:ring-2 focus-visible:ring-brand-700 ${
                  selectedCategory === cat
                    ? 'bg-brand-700 text-white shadow-md'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => openLightbox(item)}
                className="group relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-200/90 shadow-card cursor-pointer aspect-4/3"
              >
                <img
                  src={item.imageUrl}
                  alt={item.altText}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-950/80 via-transparent to-transparent opacity-90" />

                {/* Top Badge: Demo Indicator */}
                {item.isDemoPlaceholder && (
                  <div className="absolute top-3 left-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-500/90 text-slate-950 backdrop-blur-xs shadow-md">
                      <ShieldAlert className="w-3.5 h-3.5" />
                      Demo Asset
                    </span>
                  </div>
                )}

                {/* Hover zoom icon */}
                <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/20 backdrop-blur-xs text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <Maximize2 className="w-4 h-4" />
                </div>

                {/* Caption on Bottom */}
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-teal-300 block mb-0.5">
                    {item.category}
                  </span>
                  <h3 className="text-sm font-medium leading-snug drop-shadow-sm">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8 space-y-3">
              <Image className="w-12 h-12 text-slate-400 mx-auto" />
              <h4 className="font-bold text-slate-900">No images in this category</h4>
              <p className="text-slate-500 text-sm">Select another category or view all images.</p>
            </div>
          )}

          {/* Admin notice */}
          <div className="p-4 rounded-2xl bg-teal-50 border border-teal-200 text-teal-900 text-xs sm:text-sm text-center max-w-2xl mx-auto">
            Actual high-resolution photos of Sridhar Multi Speciality Hospital rooms, reception, and doctor chambers can be managed and uploaded via the Admin Portal.
          </div>
        </div>

        {/* Lightbox Modal */}
        {lightboxIndex !== null && (
          <Lightbox
            isOpen={lightboxIndex !== null}
            onClose={() => setLightboxIndex(null)}
            items={filteredItems}
            currentIndex={lightboxIndex}
            onNavigate={(newIdx) => setLightboxIndex(newIdx)}
          />
        )}
      </main>
    </>
  );
};
