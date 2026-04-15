import { useState, useEffect, useRef, useCallback } from "react";
import { searchCities, City } from "../utils/citySearch";

interface Props {
  value: City | null;
  onChange: (city: City) => void;
  placeholder?: string;
}

export default function CitySearch({ value, onChange, placeholder = "Search city…" }: Props) {
  const [query, setQuery]       = useState(value ? value.label : "");
  const [results, setResults]   = useState<City[]>([]);
  const [open, setOpen]         = useState(false);
  const [loading, setLoading]   = useState(false);
  const abortRef                = useRef<AbortController | null>(null);
  const containerRef            = useRef<HTMLDivElement>(null);

  // Sync display when value changes externally (e.g. auto-detect)
  useEffect(() => {
    if (value) setQuery(value.label);
  }, [value]);

  const doSearch = useCallback(async (q: string) => {
    if (abortRef.current) abortRef.current.abort();
    abortRef.current = new AbortController();
    setLoading(true);
    try {
      const r = await searchCities(q, abortRef.current.signal);
      setResults(r);
      setOpen(r.length > 0);
    } catch {
      // aborted — ignore
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!query || query.trim().length < 2) { setResults([]); setOpen(false); return; }
    const t = setTimeout(() => doSearch(query), 280);
    return () => clearTimeout(t);
  }, [query, doSearch]);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const select = (city: City) => {
    onChange(city);
    setQuery(city.label);
    setOpen(false);
    setResults([]);
  };

  return (
    <div ref={containerRef} style={{ position: "relative", flex: 1 }}>
      <input
        type="text"
        value={query}
        onChange={(e) => { setQuery(e.target.value); if (!e.target.value) onChange(null as unknown as City); }}
        onFocus={() => results.length > 0 && setOpen(true)}
        placeholder={placeholder}
        style={{
          width: "100%",
          border: "none",
          background: "transparent",
          fontSize: 16,
          color: "var(--text-primary)",
          outline: "none",
          padding: 0,
        }}
      />
      {loading && (
        <span style={{ position: "absolute", right: 0, top: "50%", transform: "translateY(-50%)", fontSize: 12, color: "var(--text-tertiary)" }}>
          …
        </span>
      )}
      {open && results.length > 0 && (
        <div
          className="fade-in"
          style={{
            position: "absolute",
            top: "calc(100% + 8px)",
            left: -14,
            right: -14,
            background: "var(--bg)",
            border: "0.5px solid var(--border-md)",
            borderRadius: "var(--radius-md)",
            zIndex: 200,
            maxHeight: 240,
            overflowY: "auto",
            boxShadow: "0 8px 24px rgba(0,0,0,0.10)",
          }}
        >
          {results.map((city, i) => (
            <div
              key={i}
              onMouseDown={() => select(city)}
              style={{
                padding: "10px 14px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 10,
                borderBottom: i < results.length - 1 ? "0.5px solid var(--border)" : "none",
                transition: "background 0.1s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "var(--bg-secondary)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
            >
              <span style={{ fontSize: 20, flexShrink: 0 }}>{city.flag}</span>
              <span style={{ display: "flex", flexDirection: "column" }}>
                <span style={{ fontSize: 14, color: "var(--text-primary)" }}>{city.name}</span>
                <span style={{ fontSize: 11, color: "var(--text-tertiary)" }}>{city.label}</span>
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
