import { useAuthContext } from "../context/AuthContext";

// Convenience hook that re-exports auth context
// with extra helpers specific to the app
export default function useAuth() {
  const { user, login, logout, updateUser, loading, isAuthenticated, hasRole } =
    useAuthContext();

  return {
    user,
    login,
    logout,
    updateUser,
    loading,
    isAuthenticated,
    hasRole,
    // Convenience role checks
    isAdmin: hasRole("admin"),
    isDoctor: hasRole("doctor"),
    isPatient: hasRole("patient"),
    isReceptionist: hasRole("receptionist"),
    isPharmacist: hasRole("pharmacist"),
    isLabTechnician: hasRole("lab_technician"),
    isBillingStaff: hasRole("billing_staff"),
  };
}
