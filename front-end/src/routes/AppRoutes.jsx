import { BrowserRouter, Routes, Route } from "react-router-dom";

import ProtectedRoute from "../components/ProtectedRoute";

import LandingPage from "../pages/LandingPage";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Unauthorized from "../pages/Unauthorized";
import NotFound from "../pages/NotFound";

import AdminDashboard from "../pages/dashboard/AdminDashboard";
import DoctorDashboard from "../pages/DoctorDashboard";
import PatientDashboard from "../pages/PatientDashboard";
import ReceptionDashboard from "../pages/ReceptionDashboard";
import LaboratoryDashboard from "../pages/LaboratoryDashboard";
import PharmacyDashboard from "../pages/PharmacyDashboard";
import BillingDashboard from "../pages/BillingDashboard";
import AppointmentBooking from "../pages/AppointmentBooking";
import PrescriptionManagement from "../pages/PrescriptionManagement";
import LabReport from "../pages/LabReport";
import PharmacyInventory from "../pages/PharmacyInventory";
import BillingPayment from "../pages/BillingPayment";
import AISymptomAssistant from "../pages/AISymptomAssistant";
import ProfileSettings from "../pages/ProfileSettings";
import RegisterPatient from "../pages/RegisterPatient";
import LabTests from "../pages/LabTests";
import MedicineStock from "../pages/MedicineStock";
import MedicineIssue from "../pages/MedicineIssue";
import PaymentHistory from "../pages/PaymentHistory";
import Invoice from "../pages/Invoice";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/unauthorized" element={<Unauthorized />} />

        {/* Admin routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* Doctor routes */}
        <Route
          path="/doctor"
          element={
            <ProtectedRoute allowedRoles={["doctor", "admin", "receptionist", "lab_technician"]}>
              <DoctorDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/prescription"
          element={
            <ProtectedRoute allowedRoles={["doctor", "pharmacist", "patient", "admin"]}>
              <PrescriptionManagement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/lab-tests"
          element={
            <ProtectedRoute allowedRoles={["doctor", "lab_technician", "receptionist", "admin"]}>
              <LabTests />
            </ProtectedRoute>
          }
        />
        <Route
          path="/lab-report"
          element={
            <ProtectedRoute allowedRoles={["doctor", "lab_technician", "patient", "receptionist", "admin"]}>
              <LabReport />
            </ProtectedRoute>
          }
        />

        {/* Patient routes */}
        <Route
          path="/patient"
          element={
            <ProtectedRoute allowedRoles={["patient", "doctor", "receptionist", "billing_staff", "lab_technician", "pharmacist", "admin"]}>
              <PatientDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/appointment"
          element={
            <ProtectedRoute allowedRoles={["patient", "doctor", "receptionist", "admin"]}>
              <AppointmentBooking />
            </ProtectedRoute>
          }
        />
        <Route
          path="/payment"
          element={
            <ProtectedRoute allowedRoles={["patient", "billing_staff", "receptionist", "pharmacist", "admin"]}>
              <BillingPayment />
            </ProtectedRoute>
          }
        />
        <Route
          path="/payment-history"
          element={
            <ProtectedRoute allowedRoles={["patient", "billing_staff", "receptionist", "admin"]}>
              <PaymentHistory />
            </ProtectedRoute>
          }
        />

        {/* Reception routes */}
        <Route
          path="/reception"
          element={
            <ProtectedRoute allowedRoles={["receptionist", "admin"]}>
              <ReceptionDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/register-patient"
          element={
            <ProtectedRoute allowedRoles={["receptionist", "doctor", "admin"]}>
              <RegisterPatient />
            </ProtectedRoute>
          }
        />

        {/* Laboratory routes */}
        <Route
          path="/laboratory"
          element={
            <ProtectedRoute allowedRoles={["lab_technician", "admin"]}>
              <LaboratoryDashboard />
            </ProtectedRoute>
          }
        />

        {/* Pharmacy routes */}
        <Route
          path="/pharmacy"
          element={
            <ProtectedRoute allowedRoles={["pharmacist", "admin"]}>
              <PharmacyDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/inventory"
          element={
            <ProtectedRoute allowedRoles={["pharmacist", "doctor", "admin"]}>
              <PharmacyInventory />
            </ProtectedRoute>
          }
        />
        <Route
          path="/medicine-stock"
          element={
            <ProtectedRoute allowedRoles={["pharmacist", "doctor", "admin"]}>
              <MedicineStock />
            </ProtectedRoute>
          }
        />
        <Route
          path="/medicine-issue"
          element={
            <ProtectedRoute allowedRoles={["pharmacist", "admin"]}>
              <MedicineIssue />
            </ProtectedRoute>
          }
        />

        {/* Billing routes */}
        <Route
          path="/billing"
          element={
            <ProtectedRoute allowedRoles={["billing_staff", "admin"]}>
              <BillingDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/invoice"
          element={
            <ProtectedRoute allowedRoles={["billing_staff", "patient", "receptionist", "admin"]}>
              <Invoice />
            </ProtectedRoute>
          }
        />

        {/* AI Assistant - accessible by all authenticated users */}
        <Route
          path="/ai-assistant"
          element={
            <ProtectedRoute>
              <AISymptomAssistant />
            </ProtectedRoute>
          }
        />

        {/* Profile - accessible by all authenticated users */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <ProfileSettings />
            </ProtectedRoute>
          }
        />

        {/* 404 catch-all */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;

