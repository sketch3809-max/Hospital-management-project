import { useState } from "react";
import "../styles/passwordInput.css";

/**
 * Generate a strong hospital-standard compliant password:
 * Contains at least 1 uppercase, 1 lowercase, 1 digit, 1 special character, length 12
 */
export function generateStrongPassword() {
  const uppers = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  const lowers = "abcdefghijkmnpqrstuvwxyz";
  const numbers = "23456789";
  const symbols = "@#$!%*?&";
  const all = uppers + lowers + numbers + symbols;

  let pwd = "";
  pwd += uppers[Math.floor(Math.random() * uppers.length)];
  pwd += lowers[Math.floor(Math.random() * lowers.length)];
  pwd += numbers[Math.floor(Math.random() * numbers.length)];
  pwd += symbols[Math.floor(Math.random() * symbols.length)];

  for (let i = 4; i < 12; i++) {
    pwd += all[Math.floor(Math.random() * all.length)];
  }

  // Shuffle
  return pwd
    .split("")
    .sort(() => 0.5 - Math.random())
    .join("");
}

export default function PasswordInput({
  name = "password",
  placeholder = "Password",
  value = "",
  onChange,
  required = false,
  showRules = false,
  showGenerator = false,
  onGenerate,
  confirmValue = null,
  autoComplete = "new-password",
  id,
}) {
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  // Check rules
  const hasMinLength = value.length >= 8;
  const hasUpper = /[A-Z]/.test(value);
  const hasLower = /[a-z]/.test(value);
  const hasNumber = /[0-9]/.test(value);
  const hasSpecial = /[^A-Za-z0-9]/.test(value);

  const passedCount = [hasMinLength, hasUpper, hasLower, hasNumber, hasSpecial].filter(Boolean).length;

  let strengthLabel = "Very Weak";
  let strengthColor = "#ef4444";
  let strengthWidth = "20%";

  if (passedCount === 2) {
    strengthLabel = "Weak";
    strengthColor = "#f97316";
    strengthWidth = "40%";
  } else if (passedCount === 3) {
    strengthLabel = "Fair";
    strengthColor = "#eab308";
    strengthWidth = "60%";
  } else if (passedCount === 4) {
    strengthLabel = "Good";
    strengthColor = "#3b82f6";
    strengthWidth = "80%";
  } else if (passedCount === 5) {
    strengthLabel = "Strong";
    strengthColor = "#059669";
    strengthWidth = "100%";
  }

  const handleGenerateClick = (e) => {
    e.preventDefault();
    const strong = generateStrongPassword();
    if (onGenerate) {
      onGenerate(strong);
    } else if (onChange) {
      onChange({ target: { name, value: strong } });
    }
  };

  return (
    <div className="password-field-wrapper">
      <div className="password-input-inner">
        <input
          id={id || name}
          type={showPassword ? "text" : "password"}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          autoComplete={autoComplete}
          required={required}
        />

        <button
          type="button"
          className="password-toggle-btn"
          onClick={() => setShowPassword(!showPassword)}
          title={showPassword ? "Hide password" : "Show password"}
          aria-label={showPassword ? "Hide password" : "Show password"}
        >
          {showPassword ? (
            // Eye Open / Hide Icon
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          ) : (
            // Eye Closed / Slashed Icon
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
              <line x1="1" y1="1" x2="23" y2="23" />
            </svg>
          )}
        </button>
      </div>

      {/* Generator Button */}
      {showGenerator && (
        <div className="password-generator-bar">
          <button
            type="button"
            className="btn-generate-password"
            onClick={handleGenerateClick}
          >
            🎲 Generate Strong Password
          </button>
        </div>
      )}

      {/* Password Strength Indicator */}
      {showRules && value.length > 0 && (
        <div className="password-strength-container">
          <div className="strength-bar-bg">
            <div
              className="strength-bar-fill"
              style={{
                width: strengthWidth,
                backgroundColor: strengthColor,
              }}
            />
          </div>
          <span className="strength-text" style={{ color: strengthColor }}>
            Strength: {strengthLabel}
          </span>
        </div>
      )}

      {/* Live Password Rules Checklist */}
      {showRules && (isFocused || value.length > 0) && (
        <div className="password-rules-box">
          <div className="password-rules-title">
            🔒 Password Requirements:
          </div>
          <ul className="password-rules-list">
            <li className={`password-rule-item ${hasMinLength ? "valid" : "invalid"}`}>
              <span className="rule-icon">{hasMinLength ? "✓" : "○"}</span>
              8+ Characters
            </li>
            <li className={`password-rule-item ${hasUpper ? "valid" : "invalid"}`}>
              <span className="rule-icon">{hasUpper ? "✓" : "○"}</span>
              Uppercase (A-Z)
            </li>
            <li className={`password-rule-item ${hasLower ? "valid" : "invalid"}`}>
              <span className="rule-icon">{hasLower ? "✓" : "○"}</span>
              Lowercase (a-z)
            </li>
            <li className={`password-rule-item ${hasNumber ? "valid" : "invalid"}`}>
              <span className="rule-icon">{hasNumber ? "✓" : "○"}</span>
              Number (0-9)
            </li>
            <li className={`password-rule-item ${hasSpecial ? "valid" : "invalid"}`}>
              <span className="rule-icon">{hasSpecial ? "✓" : "○"}</span>
              Symbol (@#$!%*?)
            </li>
          </ul>
        </div>
      )}

      {/* Confirm Password matching status */}
      {confirmValue !== null && confirmValue.length > 0 && (
        <div
          className={`password-match-status ${
            value === confirmValue ? "matched" : "unmatched"
          }`}
        >
          {value === confirmValue ? "✓ Passwords match" : "✕ Passwords do not match"}
        </div>
      )}
    </div>
  );
}
