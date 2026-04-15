import { City } from "../utils/citySearch";
import CitySearch from "./CitySearch";

interface Props {
  city: City | null;
  onCityChange: (city: City) => void;
}

export default function TheirLocationCard({ city, onCityChange }: Props) {
  return (
    <div style={{
      background: "var(--bg)",
      border: "0.5px solid var(--border)",
      borderRadius: "var(--radius-lg)",
      padding: "1.25rem",
      marginBottom: "0.75rem",
      position: "relative",
    }}>
      <div style={{ marginBottom: "0.75rem" }}>
        <span style={{ fontSize: 11, fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text-secondary)" }}>
          Their location
        </span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ fontSize: 22, flexShrink: 0, minWidth: 28 }}>{city?.flag ?? "🌐"}</span>
        <CitySearch value={city} onChange={onCityChange} placeholder="Search their city…" />
      </div>
    </div>
  );
}
