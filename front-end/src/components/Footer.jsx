import { Link } from "react-router-dom";
import Logo from "./Logo";

function Footer() {
  return (
    <footer id="about" className="footer">
      <div className="footer-container">
        {/* Column 1: Hospital Brand & Mission */}
        <div className="footer-col footer-brand-col">
          <div className="footer-logo">
            <Logo />
          </div>
          <p className="footer-desc">
            Next-generation multi-specialty healthcare platform integrating world-class clinical
            expertise with intelligent AI assistance for rapid diagnoses, digital prescriptions, and 24/7 care.
          </p>
          <div className="footer-badges">
            <span className="badge-item">🛡️ NABH Accredited</span>
            <span className="badge-item">🏆 ISO 9001:2015</span>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="footer-col">
          <h4 className="footer-col-title">Quick Links</h4>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><a href="#services">Our Services</a></li>
            <li><a href="#departments">Medical Departments</a></li>
            <li><a href="#ai-preview">AI Symptom Assistant</a></li>
            <li><a href="#faqs">Patient FAQs</a></li>
            <li><Link to="/appointment">Book Appointment</Link></li>
          </ul>
        </div>

        {/* Column 3: Medical Specialties */}
        <div className="footer-col">
          <h4 className="footer-col-title">Specialties</h4>
          <ul className="footer-links">
            <li><span>Cardiology & Heart Care</span></li>
            <li><span>Neurology & Spine</span></li>
            <li><span>Orthopedics & Joint Care</span></li>
            <li><span>Pediatrics & Neonatology</span></li>
            <li><span>Clinical Pathology Lab</span></li>
            <li><span>24/7 Central Pharmacy</span></li>
          </ul>
        </div>

        {/* Column 4: Emergency & Contact */}
        <div className="footer-col footer-contact-col">
          <h4 className="footer-col-title">24/7 Emergency & Help</h4>
          <div className="footer-contact-item">
            <span className="contact-icon">🚨</span>
            <div>
              <strong>Emergency Ambulance</strong>
              <p>108 / +91 98765 43210</p>
            </div>
          </div>
          <div className="footer-contact-item">
            <span className="contact-icon">📞</span>
            <div>
              <strong>Appointments Desk</strong>
              <p>+91 98765 43211</p>
            </div>
          </div>
          <div className="footer-contact-item">
            <span className="contact-icon">📍</span>
            <div>
              <strong>Location</strong>
              <p>124 Health Avenue, Central District, Chennai, TN</p>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Hospital AI Management System. All Rights Reserved. Built with Precision & Care.</p>
        <div className="footer-legal-links">
          <Link to="/privacy">Privacy Policy</Link>
          <span>•</span>
          <Link to="/terms">Terms of Service</Link>
          <span>•</span>
          <Link to="/login">Staff Portal</Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;