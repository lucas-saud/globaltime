import { City } from "../utils/citySearch";
import { ConvertedTime, formatTime12, getDateLabel, getHourQuality, formatOffset } from "../utils/timezone";

interface Props {
  city: City;
  result: ConvertedTime;
}

function QualityBadge({ hours }: { hours: number }) {
  const q = getHourQuality(hours);
  const map = {
    working: { text: "✓ Working hours",  bg: "var(--green-light)",  color: "var(--green-dark)",  border: "var(--green-border)" },
    early:   { text: "☀️ Early morning", bg: "#FAEEDA",             color: "#633806",             border: "#EF9F27" },
    evening: { text: "🌆 Evening",       bg: "#FAEEDA",             color: "#633806",             border: "#EF9F27" },
    night:   { text: "🌙 Outside hours", bg: "#FCEBEB",             color: "#501313",             border: "#F09595" },
  };
  const s = map[q];
  return (
    <span style={{
      display: "inline-block",
      marginTop: "0.65rem",
      fontSize: 12,
      fontWeight: 500,
      padding: "3px 10px",
      borderRadius: 20,
      background: s.bg,
      color: s.color,
      border: `0.5px solid ${s.border}`,
    }}>
      {s.text}
    </span>
  );
}

export default function ResultCard({ city, result }: Props) {
  const dateStr = getDateLabel(city.timezone, result.dayOffset);
  const offset  = formatOffset(city.timezone);

  return (
    <div
      className="fade-in"
      style={{
        background: "var(--bg)",
        border: "0.5px solid var(--border)",
        borderRadius: "var(--radius-lg)",
        padding: "1.25rem",
        marginBottom: "0.75rem",
      }}
    >
      <div style={{ fontSize: 11, fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text-secondary)", marginBottom: "0.75rem" }}>
        Their time
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: "0.6rem" }}>
        <span style={{ fontSize: 22 }}>{city.flag}</span>
        <span style={{ fontSize: 15, fontWeight: 500 }}>{city.label}</span>
      </div>

      <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 42, fontWeight: 400, lineHeight: 1, marginBottom: "0.35rem" }}>
        {formatTime12(result.hours, result.minutes)}
      </div>

      <div style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 2 }}>
        {dateStr}
        {result.dayOffset !== 0 && (
          <span style={{ marginLeft: 6, fontSize: 11, color: "var(--text-tertiary)" }}>
            ({result.dayOffset > 0 ? "next day" : "previous day"})
          </span>
        )}
      </div>

      <div style={{ fontSize: 12, color: "var(--text-tertiary)" }}>{offset}</div>

      <QualityBadge hours={result.hours} />
    </div>
  );
}
