import { Link } from "react-router-dom";
import "../styles/authLayout.css";

/**
 * Shared layout for Login / Register public auth pages.
 */
export default function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="auth-layout">
      <div className="auth-layout-panel">
        <Link to="/" className="auth-brand">
          🏥 Hospital AI
        </Link>
        {title && <h1 className="auth-title">{title}</h1>}
        {subtitle && <p className="auth-subtitle">{subtitle}</p>}
        {children}
      </div>
    </div>
  );
}
