import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ServiceCard from "../components/ServiceCard";
import Footer from "../components/Footer";
import DynamicCalendarIcon from "../components/DynamicCalendarIcon";

import "../styles/landing.css";

const DEPARTMENTS = [
  {
    id: "cardiology",
    name: "Cardiology",
    icon: "🫀",
    headDoctor: "Dr. Kumar Sankaran (MD, DM)",
    experience: "18+ Years Exp",
    description:
      "Comprehensive cardiac diagnostics, ECG, 2D Echocardiography, hypertension management, and preventive heart wellness.",
    treatments: ["2D Echo & Doppler", "12-Lead Digital ECG", "Hypertension & Lipid Care", "Post-Angioplasty Rehab"],
    timings: "Mon – Sat: 9:00 AM – 2:00 PM",
  },
  {
    id: "neurology",
    name: "Neurology",
    icon: "🧠",
    headDoctor: "Dr. Ananya Sharma (DM Neurology)",
    experience: "14+ Years Exp",
    description:
      "Specialized diagnosis and clinical management for migraines, stroke recovery, epilepsy, neuropathy, and spine disorders.",
    treatments: ["Migraine & Headache Clinic", "EEG & Nerve Conduction", "Stroke Management", "Memory & Dementia Care"],
    timings: "Mon – Fri: 10:00 AM – 4:00 PM",
  },
  {
    id: "orthopedics",
    name: "Orthopedics",
    icon: "🦴",
    headDoctor: "Dr. Rajesh Varma (MS Ortho)",
    experience: "16+ Years Exp",
    description:
      "Advanced joint care, fracture treatment, sports injuries, arthritis therapies, and spine rehabilitation.",
    treatments: ["Joint Pain & Arthritis Care", "Fracture Reduction & Casting", "Sports Injury Clinic", "Digital Bone Density (DEXA)"],
    timings: "Mon – Sat: 9:00 AM – 1:00 PM",
  },
  {
    id: "pediatrics",
    name: "Pediatrics",
    icon: "👶",
    headDoctor: "Dr. Priya Raman (MD Pediatrics)",
    experience: "12+ Years Exp",
    description:
      "Gentle, comprehensive healthcare for newborns, infants, children, and teens with complete immunization schedules.",
    treatments: ["Childhood Immunizations", "Growth & Milestone Tracking", "Pediatric Infections & Asthma", "Newborn Care"],
    timings: "Mon – Sat: 8:30 AM – 6:00 PM",
  },
  {
    id: "general",
    name: "General Medicine",
    icon: "🩺",
    headDoctor: "Dr. Sandeep Nair (MD General Med)",
    experience: "20+ Years Exp",
    description:
      "Preventive full-body health assessments, chronic lifestyle disease management (Diabetes, BP), and acute viral illness care.",
    treatments: ["Diabetes & Thyroid Clinic", "Fever & Viral Infection Triage", "Comprehensive Health Checkups", "Geriatric Care"],
    timings: "Mon – Sun: 8:00 AM – 8:00 PM",
  },
  {
    id: "dermatology",
    name: "Dermatology",
    icon: "✨",
    headDoctor: "Dr. Shalini Menon (MD DVL)",
    experience: "11+ Years Exp",
    description:
      "Advanced clinical dermatology for eczema, psoriasis, acne management, allergy patch testing, and laser skin treatments.",
    treatments: ["Acne & Scar Therapies", "Allergy & Eczema Solutions", "Hair Fall & Scalp Clinic", "Skin Biopsy & Dermoscopy"],
    timings: "Tue – Sat: 11:00 AM – 5:00 PM",
  },
];

const FAQS = [
  {
    q: "How do I book a doctor appointment online?",
    a: "You can click the 'Book Appointment' button at any time, choose your desired department or doctor, pick a convenient date & time slot, and confirm your booking in under 60 seconds.",
  },
  {
    q: "How accurate is the AI Symptom Assistant?",
    a: "Our AI Symptom Assistant uses trained clinical algorithms to assess symptoms, identify potential causes, and recommend the right specialist department. However, it is an advisory triage tool and not a substitute for clinical diagnosis.",
  },
  {
    q: "How soon can I access my diagnostic lab test reports?",
    a: "Most routine pathology tests (such as CBC, Blood Sugar, Lipid Profile, LFT/KFT) are processed and automatically uploaded to your Patient Portal within 2 to 4 hours.",
  },
  {
    q: "Can I collect my prescribed medicines at the Hospital Pharmacy?",
    a: "Yes! As soon as your doctor writes an e-prescription, it is instantly routed to our 24/7 central hospital pharmacy counter where you can collect verified genuine medications without waiting.",
  },
  {
    q: "What payment methods are supported?",
    a: "We support all major payment modes including UPI (Google Pay, PhonePe, Paytm), Credit/Debit Cards, Net Banking, and Hospital Billing Counter Cash.",
  },
];

function LandingPage() {
  const navigate = useNavigate();
  const [activeDept, setActiveDept] = useState(DEPARTMENTS[0]);
  const [openFaq, setOpenFaq] = useState(null);
  const [aiDemoSymptom, setAiDemoSymptom] = useState("");
  const [aiDemoResult, setAiDemoResult] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq((prev) => (prev === index ? null : index));
  };

  const handleAiDemo = (e) => {
    e.preventDefault();
    if (!aiDemoSymptom.trim()) return;

    const lower = aiDemoSymptom.toLowerCase();
    let result = {
      triage: "Routine Consultation",
      dept: "General Medicine",
      icon: "🩺",
      advice: "Recommended to schedule a consultation with General Medicine for clinical examination and lab checkup.",
    };

    if (lower.includes("chest") || lower.includes("heart") || lower.includes("breath")) {
      result = {
        triage: "Priority Cardiac Triage",
        dept: "Cardiology",
        icon: "🫀",
        advice: "Chest discomfort or breathlessness requires priority evaluation by a Cardiologist. Seek emergency care if severe.",
      };
    } else if (lower.includes("headache") || lower.includes("dizzy") || lower.includes("migraine")) {
      result = {
        triage: "Neurology Consultation",
        dept: "Neurology",
        icon: "🧠",
        advice: "Persistent headaches or dizziness should be examined by a Neurologist to evaluate neurological causes.",
      };
    } else if (lower.includes("bone") || lower.includes("joint") || lower.includes("knee") || lower.includes("back")) {
      result = {
        triage: "Orthopedics Evaluation",
        dept: "Orthopedics",
        icon: "🦴",
        advice: "Joint or skeletal pain is best evaluated by an Orthopedic specialist with digital X-Ray imaging.",
      };
    } else if (lower.includes("child") || lower.includes("baby") || lower.includes("infant")) {
      result = {
        triage: "Pediatric Care",
        dept: "Pediatrics",
        icon: "👶",
        advice: "Symptoms in children require specialized assessment by a pediatrician.",
      };
    }

    setAiDemoResult(result);
  };

  return (
    <div className="landing-page-root">
      <Navbar />

      <Hero />

      {/* Quick Emergency & Action Strip */}
      <div className="quick-action-strip">
        <div className="quick-strip-container">
          <div className="quick-strip-item">
            <span className="strip-icon">🚑</span>
            <div>
              <strong>Emergency Ambulance</strong>
              <p>Dial 108 / 24/7 Rapid Response</p>
            </div>
          </div>
          <div className="quick-strip-item">
            <span className="strip-icon">🩺</span>
            <div>
              <strong>Instant OPD Booking</strong>
              <p>Same-day Doctor Slots Available</p>
            </div>
          </div>
          <div className="quick-strip-item">
            <span className="strip-icon">🧪</span>
            <div>
              <strong>Fast Lab Reports</strong>
              <p>Digital Results in 2-4 Hours</p>
            </div>
          </div>
          <div className="quick-strip-item">
            <span className="strip-icon">💊</span>
            <div>
              <strong>24/7 Pharmacy</strong>
              <p>100% Genuine Certified Medicines</p>
            </div>
          </div>
        </div>
      </div>

      {/* Hospital Metrics & Quick Stats Bar */}
      <section className="stats-bar">
        <div className="stat-item">
          <span className="stat-number">50+</span>
          <span className="stat-label">Specialist Doctors</span>
        </div>
        <div className="stat-divider" />
        <div className="stat-item">
          <span className="stat-number">100+</span>
          <span className="stat-label">Diagnostic Tests</span>
        </div>
        <div className="stat-divider" />
        <div className="stat-item">
          <span className="stat-number">24/7</span>
          <span className="stat-label">Pharmacy & Emergency</span>
        </div>
        <div className="stat-divider" />
        <div className="stat-item">
          <span className="stat-number">10k+</span>
          <span className="stat-label">Happy Patients Treated</span>
        </div>
      </section>

      {/* Core Services Section with Detail Popups */}
      <ServiceCard />

      {/* Medical Departments & Specialties Showcase */}
      <section id="departments" className="departments-section">
        <div className="section-header">
          <span className="section-subtitle">Clinical Excellence</span>
          <h2>Specialized Medical Departments</h2>
          <p className="section-lead">
            Explore our advanced clinical specialties led by board-certified department heads and senior consultants.
          </p>
        </div>

        <div className="departments-container">
          {/* Department Selection Tabs */}
          <div className="dept-tabs">
            {DEPARTMENTS.map((dept) => (
              <button
                key={dept.id}
                className={`dept-tab-btn ${activeDept.id === dept.id ? "active-dept-tab" : ""}`}
                onClick={() => setActiveDept(dept)}
              >
                <span className="tab-icon">{dept.icon}</span>
                <span className="tab-name">{dept.name}</span>
              </button>
            ))}
          </div>

          {/* Active Department Info Card */}
          <div className="dept-card-display">
            <div className="dept-card-header">
              <div className="dept-badge-icon">{activeDept.icon}</div>
              <div>
                <h3>{activeDept.name} Department</h3>
                <p className="dept-doctor-lead">
                  Lead Consultant: <strong>{activeDept.headDoctor}</strong> ({activeDept.experience})
                </p>
              </div>
            </div>

            <p className="dept-description">{activeDept.description}</p>

            <div className="dept-treatments-box">
              <h4>Key Diagnostic & Clinical Procedures:</h4>
              <div className="treatment-tags">
                {activeDept.treatments.map((t, idx) => (
                  <span key={idx} className="treatment-tag">
                    ✓ {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="dept-card-footer">
              <div className="dept-timing-info">
                <span>⏰ OPD Hours:</span>
                <strong>{activeDept.timings}</strong>
              </div>
              <button
                className="btn-dept-book"
                onClick={() => navigate("/appointment")}
              >
                Book with {activeDept.name} Specialist →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* AI Symptom Assistant Live Interactive Showcase */}
      <section id="ai-preview" className="ai-showcase-section">
        <div className="ai-showcase-container">
          <div className="ai-showcase-info">
            <span className="ai-glow-tag">🤖 Smart AI Health Triage</span>
            <h2>Get Instant AI Guidance Before Your Visit</h2>
            <p>
              Not sure which doctor to consult? Our AI Clinical Assistant evaluates your symptoms in real-time,
              estimates urgency level, and matches you with the ideal specialist department.
            </p>
            <ul className="ai-benefits-list">
              <li>⚡ Instant preliminary symptom triage available 24/7</li>
              <li>🛡️ Helps differentiate routine checkups from emergency symptoms</li>
              <li>📅 One-click booking directly into the matched department</li>
            </ul>
            <button
              className="btn-launch-ai"
              onClick={() => navigate("/ai-assistant")}
            >
              Launch Full AI Assistant →
            </button>
          </div>

          {/* Interactive Simulation Sandbox */}
          <div className="ai-sandbox-card">
            <div className="sandbox-header">
              <div className="sandbox-bot-title">
                <span className="bot-pulse-dot" />
                <strong>Try Quick AI Triage Simulation</strong>
              </div>
              <span className="sandbox-badge">Interactive Demo</span>
            </div>

            <form onSubmit={handleAiDemo} className="sandbox-form">
              <label htmlFor="ai-demo-input">Describe your symptom:</label>
              <div className="sandbox-input-row">
                <input
                  id="ai-demo-input"
                  type="text"
                  placeholder="e.g. chest heaviness, severe headache, knee joint pain..."
                  value={aiDemoSymptom}
                  onChange={(e) => setAiDemoSymptom(e.target.value)}
                />
                <button type="submit" className="btn-sandbox-check">
                  Triage
                </button>
              </div>
              <div className="sample-chips">
                <span onClick={() => setAiDemoSymptom("Chest discomfort and breathing trouble")}>
                  💡 Chest discomfort
                </span>
                <span onClick={() => setAiDemoSymptom("Severe migraine with dizziness")}>
                  💡 Migraine & Dizziness
                </span>
                <span onClick={() => setAiDemoSymptom("Knee pain and joint swelling")}>
                  💡 Knee pain
                </span>
              </div>
            </form>

            {aiDemoResult && (
              <div className="sandbox-result-box">
                <div className="result-header">
                  <span className="result-icon">{aiDemoResult.icon}</span>
                  <div>
                    <span className="result-triage-badge">{aiDemoResult.triage}</span>
                    <h5>Recommended: {aiDemoResult.dept}</h5>
                  </div>
                </div>
                <p className="result-advice">{aiDemoResult.advice}</p>
                <button
                  className="btn-result-action"
                  onClick={() => navigate("/appointment")}
                >
                  Book with {aiDemoResult.dept} Specialist Now
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* How It Works: 3 Simple Steps */}
      <section className="how-it-works-section">
        <div className="section-header">
          <span className="section-subtitle">Simple & Hassle-Free</span>
          <h2>How Your Digital Care Journey Works</h2>
          <p className="section-lead">
            From booking to consultation, our integrated healthcare portal ensures a seamless experience.
          </p>
        </div>

        <div className="steps-grid">
          <div className="step-card">
            <div className="step-number">1</div>
            <div className="step-icon">🔍</div>
            <h3>Choose Specialist or AI Triage</h3>
            <p>Select your required department or describe your symptoms to our smart AI assistant for guidance.</p>
          </div>

          <div className="step-card">
            <div className="step-number">2</div>
            <div className="step-icon"><DynamicCalendarIcon size={36} /></div>
            <h3>Book in 60 Seconds</h3>
            <p>Pick your preferred date and time slot. Receive instant SMS & digital portal confirmation.</p>
          </div>

          <div className="step-card">
            <div className="step-number">3</div>
            <div className="step-icon">📱</div>
            <h3>Digital Records & Follow-up</h3>
            <p>Access your digital prescriptions, lab test reports, and invoices anytime from your patient dashboard.</p>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-us">
        <div className="why-header">
          <span className="services-subtitle">Why Choose Us</span>
          <h2>Next-Generation Healthcare Technology</h2>
          <p className="services-lead">
            Combining empathetic medical excellence with smart AI assistance, digital health records,
            and 24/7 patient support.
          </p>
        </div>

        <div className="why-grid">
          <div className="why-card">
            <div className="why-icon">⚡</div>
            <h3>Zero-Wait Digital Records</h3>
            <p>
              Clinical notes, lab reports, and prescriptions are synchronized instantly
              to your digital patient portal in real time.
            </p>
          </div>

          <div className="why-card">
            <div className="why-icon">🤖</div>
            <h3>Smart AI Triaging</h3>
            <p>
              Evaluate your symptoms before your visit to get matched with the exact specialist
              and department tailored to your condition.
            </p>
          </div>

          <div className="why-card">
            <div className="why-icon">🛡️</div>
            <h3>Accredited & Safe</h3>
            <p>
              Board-certified senior doctors, ISO-standard diagnostic lab equipment,
              and 100% genuine temperature-monitored medicines.
            </p>
          </div>

          <div className="why-card">
            <div className="why-icon">💳</div>
            <h3>Transparent Pricing</h3>
            <p>
              No hidden fees. Upfront consultation charges, itemized diagnostic testing invoices,
              and multiple digital payment options.
            </p>
          </div>
        </div>
      </section>

      {/* Verified Patient Reviews / Testimonials */}
      <section className="testimonials-section">
        <div className="section-header">
          <span className="section-subtitle">Real Patient Experiences</span>
          <h2>Trusted by Thousands of Happy Families</h2>
        </div>

        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div className="testimonial-stars">★★★★★</div>
            <p className="testimonial-text">
              "Booking an appointment for my father with Dr. Kumar was effortless. We received the digital lab reports
              on our phone in just 2 hours. Truly world-class hospital management!"
            </p>
            <div className="testimonial-author">
              <div className="author-avatar">👨‍💼</div>
              <div>
                <strong>Rajesh Sundaram</strong>
                <span>Cardiology Patient</span>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <div className="testimonial-stars">★★★★★</div>
            <p className="testimonial-text">
              "The AI Symptom Assistant helped triage my severe headache and directed me straight to Neurology.
              The treatment was prompt and caring. Highly recommended!"
            </p>
            <div className="testimonial-author">
              <div className="author-avatar">👩‍💼</div>
              <div>
                <strong>Meera Krishnan</strong>
                <span>Neurology Patient</span>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <div className="testimonial-stars">★★★★★</div>
            <p className="testimonial-text">
              "The 24/7 Pharmacy and transparent billing made our discharge process stress-free. Everything was clear,
              itemized, and accessible in the patient portal."
            </p>
            <div className="testimonial-author">
              <div className="author-avatar">👨‍🔬</div>
              <div>
                <strong>Arun Prakash</strong>
                <span>General Medicine Patient</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions (FAQ Accordion) */}
      <section id="faqs" className="faqs-section">
        <div className="section-header">
          <span className="section-subtitle">Got Questions?</span>
          <h2>Frequently Asked Questions</h2>
          <p className="section-lead">Everything you need to know about booking, services, and digital records.</p>
        </div>

        <div className="faqs-container">
          {FAQS.map((faq, index) => (
            <div
              key={index}
              className={`faq-item ${openFaq === index ? "faq-open" : ""}`}
              onClick={() => toggleFaq(index)}
            >
              <div className="faq-question">
                <h4>{faq.q}</h4>
                <span className="faq-toggle-icon">{openFaq === index ? "−" : "+"}</span>
              </div>
              {openFaq === index && <div className="faq-answer">{faq.a}</div>}
            </div>
          ))}
        </div>
      </section>

      {/* High-Impact Final Call to Action Banner */}
      <section className="cta-banner-section">
        <div className="cta-banner-card">
          <div className="cta-content">
            <h2>Your Health Deserves Exceptional Care</h2>
            <p>
              Join over 10,000+ satisfied patients who trust Hospital AI for expert medical consultations,
              accurate diagnostics, and round-the-clock clinical support.
            </p>
            <div className="cta-buttons">
              <button
                className="btn-cta-primary"
                onClick={() => navigate("/appointment")}
              >
                <DynamicCalendarIcon size={20} />
                <span>Book Doctor Appointment</span>
              </button>
              <button
                className="btn-cta-secondary"
                onClick={() => navigate("/ai-assistant")}
              >
                🤖 Test AI Symptom Checker
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default LandingPage;