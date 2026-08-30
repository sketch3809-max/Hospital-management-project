function DynamicCalendarIcon({ className = "", size = 20 }) {
  const today = new Date();
  const day = today.getDate();
  const month = today.toLocaleString("en-US", { month: "short" }).toUpperCase();

  return (
    <span
      className={`dynamic-calendar-icon ${className}`}
      title={`Today: ${month} ${day}`}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: `${size}px`,
        height: `${size}px`,
        verticalAlign: "middle",
        flexShrink: 0,
      }}
    >
      <svg
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: "100%", height: "100%", overflow: "visible" }}
      >
        {/* Calendar Card Base */}
        <rect
          x="2"
          y="5"
          width="28"
          height="24"
          rx="5"
          fill="#ffffff"
          stroke="#cbd5e1"
          strokeWidth="1.5"
        />

        {/* Top Header Ribbon */}
        <path
          d="M2 10C2 7.23858 4.23858 5 7 5H25C27.7614 5 30 7.23858 30 10V11H2V10Z"
          fill="#ef4444"
        />

        {/* Calendar Hanging Pins */}
        <rect x="7" y="2" width="3" height="5" rx="1.5" fill="#f87171" />
        <rect x="22" y="2" width="3" height="5" rx="1.5" fill="#f87171" />

        {/* Dynamic Day Number (Current Date) */}
        <text
          x="16"
          y="23.5"
          fill="#0f172a"
          fontSize="12.5"
          fontWeight="800"
          textAnchor="middle"
          dominantBaseline="middle"
          fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
        >
          {day}
        </text>
      </svg>
    </span>
  );
}

export default DynamicCalendarIcon;
