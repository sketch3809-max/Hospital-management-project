function Logo({ className = "", light = false, compact = false }) {
  return (
    <div className={`brand-logo ${light ? "brand-light" : ""} ${compact ? "brand-compact" : ""} ${className}`}>
      <div className="brand-icon-wrapper">
        <svg
          className="brand-svg"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="brandGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00e5ff" />
              <stop offset="50%" stopColor="#0072ff" />
              <stop offset="100%" stopColor="#0849a8" />
            </linearGradient>
            <linearGradient id="pulseGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#a7f3d0" />
            </linearGradient>
            <filter id="glowEffect" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="1.5" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Background Squircle */}
          <rect width="40" height="40" rx="11" fill="url(#brandGrad)" />

          {/* Medical Cross Background Silhouette */}
          <path
            d="M20 9V31M9 20H31"
            stroke="#ffffff"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.35"
          />

          {/* ECG Pulse Heartbeat Line */}
          <path
            d="M8 20.5H13.5L16.5 13.5L20.5 27.5L24 16.5L26.5 20.5H32"
            stroke="url(#pulseGrad)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#glowEffect)"
          />

          {/* AI Intelligence Pulse Spark Dot */}
          <circle cx="29" cy="11" r="2.5" fill="#00e676" />
        </svg>
      </div>

      <div className="brand-text">
        <span className="brand-name">
          Hospital<span className="brand-ai-badge">AI</span>
        </span>
        {!compact && <span className="brand-subtitle">SMART HEALTHCARE</span>}
      </div>
    </div>
  );
}

export default Logo;
