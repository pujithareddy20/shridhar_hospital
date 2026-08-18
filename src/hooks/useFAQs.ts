import { useHospital } from '../context/HospitalContext';

export const useFAQs = (onlyPublished = true) => {
  const { faqs, allFaqs, loading, error, refreshData, saveFAQ, deleteFAQ } = useHospital();
  return {
    faqs: onlyPublished ? faqs : allFaqs,
    loading,
    error,
    refresh: refreshData,
    saveFAQ,
    deleteFAQ,
  };
};
