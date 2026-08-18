import { useHospital } from '../context/HospitalContext';

export const useHomepageContent = () => {
  const { homepageContent, loading, error, updateHomepageContent } = useHospital();
  return {
    homepageContent,
    loading,
    error,
    updateHomepageContent,
  };
};
