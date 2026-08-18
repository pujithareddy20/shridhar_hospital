import { useHospital } from '../context/HospitalContext';

export const useDoctors = (onlyActive = true) => {
  const { doctors, allDoctors, loading, error, refreshData, saveDoctor, deleteDoctor } = useHospital();
  return {
    doctors: onlyActive ? doctors : allDoctors,
    loading,
    error,
    refresh: refreshData,
    saveDoctor,
    deleteDoctor,
  };
};
