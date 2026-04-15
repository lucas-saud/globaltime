import { useState, useEffect } from "react";
import { City, searchCities } from "../utils/citySearch";
import { convertTime, getCurrentTimeInTimezone } from "../utils/timezone";
import LocationCard from "../components/LocationCard";
import TheirLocationCard from "../components/TheirLocationCard";
import ResultCard from "../components/ResultCard";
import ActionButtons from "../components/ActionButtons";

function getHour24(hour12: number, ampm: "AM" | "PM"): number {
  if (ampm === "AM") return hour12 === 12 ? 0 : hour12;
  return hour12 === 12 ? 12 : hour12 + 12;
}

export default function Home() {
  const [cityA, setCityA]   = useState<City | null>(null);
  const [cityB, setCityB]   = useState<City | null>(null);
  const [hour,  setHour]    = useState<number>(9);
  const [minute, setMinute] = useState<number>(0);
  const [ampm,  setAmpm]    = useState<"AM" | "PM">("AM");

  // Auto-detect on mount
  useEffect(() => {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      // Attempt to find a matching city via geocoding using the tz city segment
      const cityName = tz.split("/").pop()?.replace(/_/g, " ") ?? "";
      searchCities(cityName).then((results) => {
        // Find exact timezone match first, then fallback to first result
        const match = results.find((r) => r.timezone === tz) ?? results[0] ?? null;
        if (match) setCityA(match);
      }).catch(() => {});
    } catch {}
    // Set current time
    setNow();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  function setNow() {
    const tz  = cityA?.timezone ?? Intl.DateTimeFormat().resolvedOptions().timeZone;
    const now = getCurrentTimeInTimezone(tz);
    let h = now.hours % 12 || 12;
    const ap: "AM" | "PM" = now.hours >= 12 ? "PM" : "AM";
    const m = Math.round(now.minutes / 15) * 15;
    setHour(h);
    setMinute(m === 60 ? 0 : m);
    setAmpm(ap);
  }

  function handleDetect() {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      const cityName = tz.split("/").pop()?.replace(/_/g, " ") ?? "";
      searchCities(cityName).then((results) => {
        const match = results.find((r) => r.timezone === tz) ?? results[0] ?? null;
        if (match) setCityA(match);
      }).catch(() => {});
    } catch {}
  }

  function handleSwap() {
    const tmpA = cityA;
    setCityA(cityB);
    setCityB(tmpA);
  }

  const hour24 = getHour24(hour, ampm);
  const result = cityA && cityB
    ? convertTime(hour24, minute, cityA.timezone, cityB.timezone)
    : null;

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", padding: "2rem 1rem 4rem" }}>
      <div style={{ width: "100%", maxWidth: 480 }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div style={{ fontSize: 28, marginBottom: "0.4rem" }}>🌍</div>
          <div style={{ fontSize: 22, fontWeight: 500, letterSpacing: "-0.02em" }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#3B6D11", display: "inline-block", marginRight: 6, animation: "pulse 2s infinite", verticalAlign: "middle" }} />
            World Clock
          </div>
          <div style={{ fontSize: 13, color: "var(--text-tertiary)", marginTop: 4 }}>
            Find the best time to meet across time zones
          </div>
        </div>

        {/* Your location */}
        <LocationCard
          city={cityA}
          hour={hour}
          minute={minute}
          ampm={ampm}
          onCityChange={setCityA}
          onHourChange={setHour}
          onMinuteChange={setMinute}
          onAmpmChange={setAmpm}
          onNow={setNow}
          onDetect={handleDetect}
        />

        {/* Swap button */}
        <div style={{ display: "flex", justifyContent: "center", height: 0, position: "relative", zIndex: 2 }}>
          <button
            onClick={handleSwap}
            title="Swap cities"
            style={{
              display: "flex", alignItems: "center", justifyContent: "center",
              width: 34, height: 34, borderRadius: "50%",
              background: "var(--bg-secondary)", border: "0.5px solid var(--border)",
              cursor: "pointer", fontSize: 15, color: "var(--text-secondary)",
              position: "relative", top: -17, transition: "background 0.15s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "var(--bg-tertiary)")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "var(--bg-secondary)")}
          >
            ⇅
          </button>
        </div>

        {/* Their location */}
        <TheirLocationCard city={cityB} onCityChange={setCityB} />

        {/* Result */}
        {result && cityB && (
          <ResultCard city={cityB} result={result} />
        )}

        {/* Action buttons */}
        {result && cityA && (
          <ActionButtons cityA={cityA} hour24={hour24} minute={minute} />
        )}

        <footer style={{ marginTop: "3rem", fontSize: 12, color: "var(--text-tertiary)", textAlign: "center" }}>
          Built with ♥ &nbsp;·&nbsp; Free forever
        </footer>
      </div>
    </div>
  );
}
