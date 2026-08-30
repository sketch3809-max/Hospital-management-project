import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DynamicCalendarIcon from "./DynamicCalendarIcon";

function Hero() {
  const navigate = useNavigate();
  const [quickSymptom, setQuickSymptom] = useState("");

  const handleQuickAiCheck = (e) => {
    e.preventDefault();
    if (quickSymptom.trim()) {
      navigate(`/ai-assistant?symptom=${encodeURIComponent(quickSymptom)}`);
    } else {
      navigate("/ai-assistant");
    }
  };

  return (
    <section className="hero">
      <div className="hero-glow-bg" />
      <div className="hero-container">
        {/* Left Column: Hero Content & CTAs */}
        <div className="hero-left">
          <div className="hero-pill-badge">
            <span className="pill-dot" />
            <span>AI-Powered Next-Gen Healthcare</span>
          </div>

          <h1 className="hero-title">
            Compassionate Care Meets <span className="text-gradient">Smart AI Technology</span>
          </h1>

          <p className="hero-description">
            Experience seamless medical consultations with top board-certified doctors,
            rapid 24/7 automated diagnostic tests, instant digital prescriptions, and
            intelligent AI symptom triaging.
          </p>

          <div className="hero-actions">
            <button
              className="btn-hero-primary"
              onClick={() => navigate("/appointment")}
            >
              <DynamicCalendarIcon size={20} />
              <span>Book Appointment</span>
            </button>
            <button
              className="btn-hero-secondary"
              onClick={() => navigate("/ai-assistant")}
            >
              🤖 Try AI Symptom Assistant
            </button>
          </div>

          {/* Social Proof & Trust Badges */}
          <div className="hero-trust-metrics">
            <div className="trust-item">
              <span className="trust-stars">★★★★★</span>
              <span className="trust-text"><strong>4.9 / 5</strong> (10k+ Patient Reviews)</span>
            </div>
            <div className="trust-item">
              <span className="trust-icon">🛡️</span>
              <span className="trust-text">NABH & ISO Certified Hospital</span>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Live Hospital Widget */}
        <div className="hero-right">
          <div className="hero-live-card">
            <div className="card-glass-header">
              <div className="live-status-indicator">
                <span className="status-pulse-dot" />
                <span className="status-title">Hospital Live Portal</span>
              </div>
              <span className="live-time-badge">24/7 Operational</span>
            </div>

            {/* Doctor On-Duty Spotlight */}
            <div className="live-doctor-widget">
              <div className="doc-avatar">👨‍⚕️</div>
              <div className="doc-info">
                <h4>Dr. Kumar Sankaran</h4>
                <p>Senior Cardiologist & Internal Medicine</p>
                <span className="doc-badge">🟢 Available for Appointments Today</span>
              </div>
            </div>

            {/* Interactive Quick AI Symptom Search */}
            <form className="hero-ai-form" onSubmit={handleQuickAiCheck}>
              <label htmlFor="quick-symptom-input" className="ai-form-label">
                🤖 Quick AI Symptom Check
              </label>
              <div className="ai-input-group">
                <input
                  id="quick-symptom-input"
                  type="text"
                  placeholder="e.g., severe headache, fever & cough..."
                  value={quickSymptom}
                  onChange={(e) => setQuickSymptom(e.target.value)}
                />
                <button type="submit" className="btn-ai-submit">
                  Analyze →
                </button>
              </div>
            </form>

            {/* Quick Metrics Bar inside Card */}
            <div className="card-quick-stats">
              <div className="quick-stat">
                <span className="stat-icon">⚡</span>
                <div>
                  <strong>&lt; 15 Mins</strong>
                  <small>Avg Wait Time</small>
                </div>
              </div>
              <div className="quick-stat">
                <span className="stat-icon">🧪</span>
                <div>
                  <strong>2 Hours</strong>
                  <small>Lab Report Turnaround</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;