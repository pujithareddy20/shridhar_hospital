import { useHospital } from '../context/HospitalContext';

export const useServices = (onlyActive = true) => {
  const { services, allServices, specialties, loading, error, refreshData, saveService, deleteService } = useHospital();
  return {
    services: onlyActive ? services : allServices,
    specialties,
    loading,
    error,
    refresh: refreshData,
    saveService,
    deleteService,
  };
};
