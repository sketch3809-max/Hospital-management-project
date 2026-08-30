import { Navigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";

/**
 * Wrap routes that need auth (and optionally a specific role).
 * Usage:
 *   <ProtectedRoute allowedRoles={['doctor']}><DoctorDashboard /></ProtectedRoute>
 */
export default function ProtectedRoute({ children, allowedRoles }) {
  const { user, isAuthenticated } = useAuthContext();
  const token = localStorage.getItem("access");

  if (!token && !isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  // Token exists but user not yet in context (edge case) — check localStorage
  if (allowedRoles && !user) {
    try {
      const stored = JSON.parse(localStorage.getItem("user") || "null");
      if (!stored || !allowedRoles.includes(stored.role)) {
        return <Navigate to="/unauthorized" replace />;
      }
    } catch {
      return <Navigate to="/login" replace />;
    }
  }

  return children;
}
