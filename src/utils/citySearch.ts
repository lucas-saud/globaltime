export interface City {
  name: string;
  country: string;
  timezone: string;
  label: string;
  flag: string;
}

function countryCodeToFlag(code: string): string {
  return code
    .toUpperCase()
    .replace(/./g, (c) => String.fromCodePoint(127397 + c.charCodeAt(0)));
}

interface GeoResult {
  name: string;
  country: string;
  country_code: string;
  timezone: string;
  admin1?: string;
}

export async function searchCities(
  query: string,
  signal?: AbortSignal
): Promise<City[]> {
  if (!query || query.trim().length < 2) return [];
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
    query.trim()
  )}&count=8&language=en&format=json`;
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`Geocoding API error: ${res.status}`);
  const data = await res.json();
  return (data.results ?? []).map((r: GeoResult) => ({
    name:     r.name,
    country:  r.country,
    timezone: r.timezone,
    label:    `${r.name}${r.admin1 ? ", " + r.admin1 : ""}, ${r.country}`,
    flag:     countryCodeToFlag(r.country_code),
  }));
}
