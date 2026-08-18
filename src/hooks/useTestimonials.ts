import { useHospital } from '../context/HospitalContext';

export const useTestimonials = (onlyPublished = true) => {
  const { testimonials, allTestimonials, loading, error, refreshData, saveTestimonial, deleteTestimonial } = useHospital();
  return {
    testimonials: onlyPublished ? testimonials : allTestimonials,
    loading,
    error,
    refresh: refreshData,
    saveTestimonial,
    deleteTestimonial,
  };
};
