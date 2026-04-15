import { City } from "../utils/citySearch";

interface Props {
  cityA: City;
  hour24: number;
  minute: number;
}

const CalIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);

const btnStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 7,
  padding: "0.75rem 1rem",
  borderRadius: "var(--radius-md)",
  border: "0.5px solid var(--border-md)",
  background: "var(--bg)",
  fontSize: 13,
  fontWeight: 500,
  color: "var(--text-primary)",
  cursor: "pointer",
  transition: "background 0.15s",
  flex: 1,
};

export default function ActionButtons({ cityA, hour24, minute }: Props) {
  const pad = (n: number) => String(n).padStart(2, "0");

  const openGcal = () => {
    const now = new Date();
    const dateStr = new Intl.DateTimeFormat("en-CA", {
      timeZone: cityA.timezone,
      year: "numeric", month: "2-digit", day: "2-digit",
    }).format(now).replace(/-/g, "");
    const start = `${dateStr}T${pad(hour24)}${pad(minute)}00`;
    const end   = `${dateStr}T${pad((hour24 + 1) % 24)}${pad(minute)}00`;
    const title = `Call — ${cityA.name}`;
    window.open(
      `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${start}/${end}`,
      "_blank"
    );
  };

  return (
    <div style={{ display: "flex", gap: "0.5rem", marginTop: 0 }}>
      <button
        style={btnStyle}
        onClick={() => window.open("https://calendly.com", "_blank")}
        onMouseEnter={(e) => (e.currentTarget.style.background = "var(--bg-secondary)")}
        onMouseLeave={(e) => (e.currentTarget.style.background = "var(--bg)")}
      >
        <CalIcon /> Calendly
      </button>
      <button
        style={btnStyle}
        onClick={openGcal}
        onMouseEnter={(e) => (e.currentTarget.style.background = "var(--bg-secondary)")}
        onMouseLeave={(e) => (e.currentTarget.style.background = "var(--bg)")}
      >
        <CalIcon /> Google Calendar
      </button>
    </div>
  );
}
