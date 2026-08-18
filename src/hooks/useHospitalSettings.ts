import { useHospital } from '../context/HospitalContext';

export const useHospitalSettings = () => {
  const { info, loading, error, updateHospitalInfo } = useHospital();
  return {
    info,
    loading,
    error,
    updateHospitalInfo,
  };
};
