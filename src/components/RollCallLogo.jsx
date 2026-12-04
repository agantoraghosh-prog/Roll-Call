export default function RollCallLogo({ subtitle = "", size = "md" }) {
  const iconSize = size === "sm" ? 28 : size === "lg" ? 42 : 34;
  const fontSize = size === "sm" ? "18px" : size === "lg" ? "26px" : "21px";

  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}>
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="40" height="40" rx="10" fill="#16a34a" />
        <rect x="1" y="1" width="38" height="38" rx="9" stroke="#4ade80" strokeOpacity="0.45" />
        <path
          d="M12 20.5L17.5 26L28.5 14"
          stroke="#052e16"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 20.5L17.5 26L28.5 14"
          stroke="#f0fdf4"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div style={{ lineHeight: 1.15 }}>
        <div
          style={{
            fontSize,
            fontWeight: 800,
            letterSpacing: "-0.02em",
            color: "#f3faf6",
          }}
        >
          Roll<span style={{ color: "#4ade80" }}>Call</span>
        </div>
        {subtitle && (
          <div style={{ fontSize: "11px", color: "#93b5a6", fontWeight: 600 }}>
            {subtitle}
          </div>
        )}
      </div>
    </div>
  );
}