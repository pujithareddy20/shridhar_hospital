import { useHospital } from '../context/HospitalContext';

export const useGallery = (onlyActive = true) => {
  const { gallery, allGallery, loading, error, refreshData, saveGalleryItem, deleteGalleryItem } = useHospital();
  return {
    gallery: onlyActive ? gallery : allGallery,
    loading,
    error,
    refresh: refreshData,
    saveGalleryItem,
    deleteGalleryItem,
  };
};
