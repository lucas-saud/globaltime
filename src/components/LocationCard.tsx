import { City } from "../utils/citySearch";
import CitySearch from "./CitySearch";

interface Props {
  city: City | null;
  hour: number;       // 1–12
  minute: number;     // 0,15,30,45
  ampm: "AM" | "PM";
  onCityChange: (city: City) => void;
  onHourChange: (h: number) => void;
  onMinuteChange: (m: number) => void;
  onAmpmChange: (v: "AM" | "PM") => void;
  onNow: () => void;
  onDetect: () => void;
}

const selectStyle: React.CSSProperties = {
  border: "0.5px solid var(--border)",
  background: "var(--bg-secondary)",
  color: "var(--text-primary)",
  fontFamily: "'DM Mono', monospace",
  fontSize: 20,
  borderRadius: "var(--radius-md)",
  padding: "6px 8px",
  outline: "none",
  cursor: "pointer",
  appearance: "none" as const,
  WebkitAppearance: "none" as const,
  textAlign: "center" as const,
};

export default function LocationCard({
  city, hour, minute, ampm,
  onCityChange, onHourChange, onMinuteChange, onAmpmChange,
  onNow, onDetect,
}: Props) {
  return (
    <div style={{
      background: "var(--bg)",
      border: "0.5px solid var(--border)",
      borderRadius: "var(--radius-lg)",
      padding: "1.25rem",
      marginBottom: "0.75rem",
      position: "relative",
    }}>
      {/* Label row */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.75rem" }}>
        <span style={{ fontSize: 11, fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text-secondary)" }}>
          Your location
        </span>
        <button
          onClick={onDetect}
          style={{ fontSize: 11, fontWeight: 500, color: "var(--info-text)", background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}
        >
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3"/>
            <path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>
            <circle cx="12" cy="12" r="9" strokeDasharray="3 3"/>
          </svg>
          Detect my location
        </button>
      </div>

      {/* City search */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: "0.85rem" }}>
        <span style={{ fontSize: 22, flexShrink: 0, minWidth: 28 }}>{city?.flag ?? "🌐"}</span>
        <CitySearch value={city} onChange={onCityChange} placeholder="Search your city…" />
      </div>

      {/* Time picker */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, paddingTop: "0.85rem", borderTop: "0.5px solid var(--border)" }}>
        <span style={{ fontSize: 12, color: "var(--text-tertiary)", flexShrink: 0 }}>Meeting at</span>
        <div style={{ display: "flex", alignItems: "center", gap: 6, flex: 1 }}>
          {/* Hour */}
          <select value={hour} onChange={(e) => onHourChange(parseInt(e.target.value))} style={{ ...selectStyle, width: 58 }}>
            {Array.from({ length: 12 }, (_, i) => i + 1).map((h) => (
              <option key={h} value={h}>{String(h).padStart(2, "0")}</option>
            ))}
          </select>
          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 20, color: "var(--text-secondary)" }}>:</span>
          {/* Minute */}
          <select value={minute} onChange={(e) => onMinuteChange(parseInt(e.target.value))} style={{ ...selectStyle, width: 58 }}>
            {[0, 15, 30, 45].map((m) => (
              <option key={m} value={m}>{String(m).padStart(2, "0")}</option>
            ))}
          </select>
          {/* AM/PM */}
          <select
            value={ampm}
            onChange={(e) => onAmpmChange(e.target.value as "AM" | "PM")}
            style={{ ...selectStyle, fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 500, width: 54, padding: "6px" }}
          >
            <option>AM</option>
            <option>PM</option>
          </select>
        </div>
        <button
          onClick={onNow}
          style={{ fontSize: 11, fontWeight: 500, color: "var(--info-text)", background: "none", border: "0.5px solid var(--border)", borderRadius: 20, padding: "4px 10px", cursor: "pointer" }}
        >
          Now
        </button>
      </div>
    </div>
  );
}
