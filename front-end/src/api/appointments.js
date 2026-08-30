// Re-export appointment-related helpers from services for backward compatibility
export {
  getAppointments,
  getPrescriptions,
} from "../services/appointments";

export { getLabReports } from "../services/laboratory";
export { getInvoices } from "../services/billing";
