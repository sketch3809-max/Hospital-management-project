import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const SERVICES_DATA = [
  {
    id: "doctors",
    icon: "👨‍⚕️",
    title: "Expert Doctors",
    shortDesc:
      "Consult with experienced, board-certified specialists across multiple medical departments.",
    features: [
      "Cardiology, Neurology, Orthopedics & Pediatrics",
      "Comprehensive clinical diagnosis & follow-ups",
      "Instant digital prescriptions in your patient portal",
      "Flexible online scheduling & queue status",
    ],
    fullDetails: {
      headline: "World-Class Multi-Specialty Clinical Consultations",
      overview:
        "Our hospital houses experienced senior physicians, surgeons, and specialists committed to accurate diagnoses and personalized patient care plans.",
      departments: [
        "Cardiology (Heart & Vascular Health)",
        "Neurology (Brain & Nervous System)",
        "Orthopedics (Bones, Joints & Spine Care)",
        "Pediatrics & Child Healthcare",
        "General Medicine & Preventive Health",
        "Dermatology & Skin Wellness",
      ],
      timings: "Monday – Saturday: 8:00 AM – 8:00 PM | Emergency: 24/7",
      actionText: "Book Doctor Appointment",
      actionLink: "/appointment",
    },
  },
  {
    id: "laboratory",
    icon: "🧪",
    title: "Laboratory",
    shortDesc:
      "High-precision automated pathology, biochemistry tests, and advanced radiological imaging.",
    features: [
      "Complete Blood Count (CBC) & Lipid Profiles",
      "Liver (LFT) & Kidney (KFT) Function Panels",
      "Digital Chest X-Ray, 12-Lead ECG & Ultrasound",
      "Real-time digital reports sent directly to patient portal",
    ],
    fullDetails: {
      headline: "Advanced Automated Diagnostic & Imaging Center",
      overview:
        "Equipped with modern laboratory analyzers and digital imaging systems to deliver fast, highly accurate diagnostic test results.",
      departments: [
        "Clinical Pathology & Hematology",
        "Biochemistry & Hormonal Profiles",
        "Microbiology & Serology",
        "Digital Radiography (X-Ray) & ECG",
        "Preventive Full-Body Health Checkup Packages",
      ],
      timings: "Open 24 Hours / 7 Days a Week",
      actionText: "View Lab Tests & Reports",
      actionLink: "/lab-report",
    },
  },
  {
    id: "pharmacy",
    icon: "💊",
    title: "Pharmacy",
    shortDesc:
      "Fully stocked inpatient & outpatient pharmacy with automated inventory and digital e-prescriptions.",
    features: [
      "100% authentic medicines & life-saving drugs",
      "Direct dispensing from doctor's e-prescription",
      "Real-time stock monitoring & low-stock alerts",
      "Cold-chain storage for vaccines & insulin",
    ],
    fullDetails: {
      headline: "Central Hospital Pharmacy & Medicine Dispensation",
      overview:
        "Our central pharmacy ensures genuine, temperature-controlled medications are dispensed quickly based on digital prescriptions issued by attending doctors.",
      departments: [
        "Prescription Medicines & Antibiotics",
        "Chronic Disease Care (Diabetes, Cardiac, BP)",
        "Emergency & Critical Care Formulations",
        "Surgical Supplies & Wound Care Essentials",
        "Vitamins, Supplements & Infant Formulas",
      ],
      timings: "Open 24 Hours / 7 Days a Week",
      actionText: "View Prescriptions",
      actionLink: "/prescription",
    },
  },
  {
    id: "ai-assistant",
    icon: "🤖",
    title: "AI Assistant",
    shortDesc:
      "Intelligent AI healthcare assistant for preliminary symptom triaging, health guidance, and advice.",
    features: [
      "Instant 24/7 AI-guided preliminary symptom evaluation",
      "Specialist department & doctor recommendations",
      "Urgency indicators (Emergency vs Routine consultation)",
      "Direct one-click booking based on symptoms",
    ],
    fullDetails: {
      headline: "Next-Gen AI Healthcare Triaging & Guidance",
      overview:
        "Powered by advanced clinical AI models, our Symptom Assistant analyzes your described discomfort, suggests likely causes, and connects you to the right specialist.",
      departments: [
        "Symptom Checker & Risk Assessment",
        "Emergency Triage Flagging",
        "Department Routing & Doctor Matching",
        "Health Tips & Preventive Recommendations",
      ],
      timings: "Available 24/7 Instantly Online",
      actionText: "Launch AI Symptom Assistant",
      actionLink: "/ai-assistant",
    },
  },
];

function ServiceCard() {
  const [selectedService, setSelectedService] = useState(null);
  const navigate = useNavigate();

  const openDetails = (service, e) => {
    e.preventDefault();
    setSelectedService(service);
  };

  const closeDetails = () => setSelectedService(null);

  return (
    <section id="services" className="services">
      <div className="services-header">
        <h2>Our Services</h2>
      </div>

      <div className="cards">
        {SERVICES_DATA.map((service) => (
          <div
            key={service.id}
            className="card"
            onClick={(e) => openDetails(service, e)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && openDetails(service, e)}
          >
            <span className="card-icon">{service.icon}</span>
            <h3>{service.title}</h3>
          </div>
        ))}
      </div>

      {/* Interactive Service Detail Modal */}
      {selectedService && (
        <div className="service-modal-overlay" onClick={closeDetails}>
          <div
            className="service-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close-btn"
              onClick={closeDetails}
              aria-label="Close modal"
            >
              ✕
            </button>

            <div className="modal-header">
              <span className="modal-icon">{selectedService.icon}</span>
              <div>
                <span className="modal-badge">{selectedService.badge}</span>
                <h2>{selectedService.title}</h2>
              </div>
            </div>

            <h3 className="modal-headline">
              {selectedService.fullDetails.headline}
            </h3>

            <p className="modal-overview">
              {selectedService.fullDetails.overview}
            </p>

            <div className="modal-section">
              <h4>📋 Key Capabilities & Specialties:</h4>
              <ul className="modal-list">
                {selectedService.fullDetails.departments.map((dept, i) => (
                  <li key={i}>🔹 {dept}</li>
                ))}
              </ul>
            </div>

            <div className="modal-timing">
              <strong>⏰ Operating Hours:</strong>{" "}
              {selectedService.fullDetails.timings}
            </div>

            <div className="modal-footer">
              <button
                className="btn-modal-action"
                onClick={() => {
                  closeDetails();
                  navigate(selectedService.fullDetails.actionLink);
                }}
              >
                {selectedService.fullDetails.actionText} →
              </button>
              <button className="btn-modal-close" onClick={closeDetails}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default ServiceCard;