import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import {
  HospitalInfo,
  Doctor,
  Specialty,
  HospitalService,
  FAQItem,
  GalleryItem,
  Testimonial,
  HomepageContent,
} from '../types';
import { DataService } from '../services/dataService';
import { initialHospitalInfo, initialHomepageContent } from '../data/initialHospitalData';

interface HospitalContextType {
  info: HospitalInfo;
  homepageContent: HomepageContent;
  doctors: Doctor[];
  allDoctors: Doctor[];
  specialties: Specialty[];
  services: HospitalService[];
  allServices: HospitalService[];
  gallery: GalleryItem[];
  allGallery: GalleryItem[];
  faqs: FAQItem[];
  allFaqs: FAQItem[];
  testimonials: Testimonial[];
  allTestimonials: Testimonial[];
  loading: boolean;
  error: string | null;
  refreshData: () => Promise<void>;
  updateHospitalInfo: (newInfo: HospitalInfo) => Promise<void>;
  updateHomepageContent: (newContent: HomepageContent) => Promise<void>;
  saveDoctor: (doctor: Doctor) => Promise<void>;
  deleteDoctor: (id: string) => Promise<void>;
  saveService: (service: HospitalService) => Promise<void>;
  deleteService: (id: string) => Promise<void>;
  saveGalleryItem: (item: GalleryItem) => Promise<void>;
  deleteGalleryItem: (id: string) => Promise<void>;
  saveFAQ: (faq: FAQItem) => Promise<void>;
  deleteFAQ: (id: string) => Promise<void>;
  saveTestimonial: (testimonial: Testimonial) => Promise<void>;
  deleteTestimonial: (id: string) => Promise<void>;
}

const HospitalContext = createContext<HospitalContextType | undefined>(undefined);

export const HospitalProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [info, setInfo] = useState<HospitalInfo>(initialHospitalInfo);
  const [homepageContent, setHomepageContent] = useState<HomepageContent>(initialHomepageContent);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [allDoctors, setAllDoctors] = useState<Doctor[]>([]);
  const [specialties, setSpecialties] = useState<Specialty[]>([]);
  const [services, setServices] = useState<HospitalService[]>([]);
  const [allServices, setAllServices] = useState<HospitalService[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [allGallery, setAllGallery] = useState<GalleryItem[]>([]);
  const [faqs, setFaqs] = useState<FAQItem[]>([]);
  const [allFaqs, setAllFaqs] = useState<FAQItem[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [allTestimonials, setAllTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const refreshData = useCallback(async () => {
    try {
      setError(null);
      const [
        hInfo,
        hCms,
        activeDocs,
        rawDocs,
        specs,
        activeSrvs,
        rawSrvs,
        activeGal,
        rawGal,
        activeFq,
        rawFq,
        activeTest,
        rawTest,
      ] = await Promise.all([
        DataService.getHospitalInfo(),
        DataService.getHomepageContent(),
        DataService.getDoctors(true),
        DataService.getDoctors(false),
        DataService.getSpecialties(true),
        DataService.getServices(true),
        DataService.getServices(false),
        DataService.getGallery(true),
        DataService.getGallery(false),
        DataService.getFAQs(true),
        DataService.getFAQs(false),
        DataService.getTestimonials(true),
        DataService.getTestimonials(false),
      ]);

      setInfo(hInfo);
      setHomepageContent(hCms);
      setDoctors(activeDocs);
      setAllDoctors(rawDocs);
      setSpecialties(specs);
      setServices(activeSrvs);
      setAllServices(rawSrvs);
      setGallery(activeGal);
      setAllGallery(rawGal);
      setFaqs(activeFq);
      setAllFaqs(rawFq);
      setTestimonials(activeTest);
      setAllTestimonials(rawTest);
    } catch (err) {
      console.error('Error loading hospital data:', err);
      setError('Unable to fetch latest hospital data. Using local cached information.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshData();

    const handleDataChange = () => {
      refreshData();
    };

    window.addEventListener('sridhar_data_changed', handleDataChange);
    return () => {
      window.removeEventListener('sridhar_data_changed', handleDataChange);
    };
  }, [refreshData]);

  const updateHospitalInfo = async (newInfo: HospitalInfo) => {
    await DataService.updateHospitalInfo(newInfo);
    setInfo(newInfo);
  };

  const updateHomepageContent = async (newContent: HomepageContent) => {
    await DataService.updateHomepageContent(newContent);
    setHomepageContent(newContent);
  };

  const saveDoctor = async (doctor: Doctor) => {
    await DataService.saveDoctor(doctor);
    await refreshData();
  };

  const deleteDoctor = async (id: string) => {
    await DataService.deleteDoctor(id);
    await refreshData();
  };

  const saveService = async (service: HospitalService) => {
    await DataService.saveService(service);
    await refreshData();
  };

  const deleteService = async (id: string) => {
    await DataService.deleteService(id);
    await refreshData();
  };

  const saveGalleryItem = async (item: GalleryItem) => {
    await DataService.saveGalleryItem(item);
    await refreshData();
  };

  const deleteGalleryItem = async (id: string) => {
    await DataService.deleteGalleryItem(id);
    await refreshData();
  };

  const saveFAQ = async (faq: FAQItem) => {
    await DataService.saveFAQ(faq);
    await refreshData();
  };

  const deleteFAQ = async (id: string) => {
    await DataService.deleteFAQ(id);
    await refreshData();
  };

  const saveTestimonial = async (testimonial: Testimonial) => {
    await DataService.saveTestimonial(testimonial);
    await refreshData();
  };

  const deleteTestimonial = async (id: string) => {
    await DataService.deleteTestimonial(id);
    await refreshData();
  };

  return (
    <HospitalContext.Provider
      value={{
        info,
        homepageContent,
        doctors,
        allDoctors,
        specialties,
        services,
        allServices,
        gallery,
        allGallery,
        faqs,
        allFaqs,
        testimonials,
        allTestimonials,
        loading,
        error,
        refreshData,
        updateHospitalInfo,
        updateHomepageContent,
        saveDoctor,
        deleteDoctor,
        saveService,
        deleteService,
        saveGalleryItem,
        deleteGalleryItem,
        saveFAQ,
        deleteFAQ,
        saveTestimonial,
        deleteTestimonial,
      }}
    >
      {children}
    </HospitalContext.Provider>
  );
};

export const useHospital = (): HospitalContextType => {
  const context = useContext(HospitalContext);
  if (!context) {
    throw new Error('useHospital must be used within a HospitalProvider');
  }
  return context;
};
