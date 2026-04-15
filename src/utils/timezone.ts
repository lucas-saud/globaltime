/** Returns offset in minutes for a given IANA timezone.
 *  Handles shortOffset strings like "GMT+10", "GMT-4", "GMT+5:30".
 */
export function getOffsetMinutes(timezone: string): number {
  const parts = new Intl.DateTimeFormat("en", {
    timeZone: timezone,
    timeZoneName: "shortOffset",
  }).formatToParts(new Date());
  const str = parts.find((p) => p.type === "timeZoneName")?.value ?? "";
  const m = str.match(/GMT([+-])(\d+)(?::(\d+))?/);
  if (!m) return 0;
  return (m[1] === "+" ? 1 : -1) * (parseInt(m[2]) * 60 + parseInt(m[3] ?? "0"));
}

export interface ConvertedTime {
  hours: number;
  minutes: number;
  dayOffset: number; // -1 previous day, 0 same day, +1 next day
}

export function convertTime(
  hours: number,
  minutes: number,
  fromTz: string,
  toTz: string
): ConvertedTime {
  const offFrom = getOffsetMinutes(fromTz);
  const offTo   = getOffsetMinutes(toTz);
  const diff    = offTo - offFrom; // minutes
  const total   = hours * 60 + minutes + diff;
  const wrapped = ((total % 1440) + 1440) % 1440;
  return {
    hours:     Math.floor(wrapped / 60),
    minutes:   wrapped % 60,
    dayOffset: total < 0 ? -1 : total >= 1440 ? 1 : 0,
  };
}

export function formatOffset(timezone: string): string {
  const offMin = getOffsetMinutes(timezone);
  const sign   = offMin >= 0 ? "+" : "-";
  const abs    = Math.abs(offMin);
  const h      = Math.floor(abs / 60).toString().padStart(2, "0");
  const m      = (abs % 60).toString().padStart(2, "0");
  return `UTC${sign}${h}:${m}`;
}

export function formatTime12(h: number, m: number): string {
  const ampm = h >= 12 ? "pm" : "am";
  const h12  = h % 12 || 12;
  return `${String(h12).padStart(2, "0")}:${String(m).padStart(2, "0")} ${ampm}`;
}

export function formatTime24(h: number, m: number): string {
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

export function getDateLabel(timezone: string, dayOffset = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + dayOffset);
  return new Intl.DateTimeFormat("en-US", {
    timeZone: timezone,
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(d);
}

export function getCurrentTimeInTimezone(timezone: string): { hours: number; minutes: number } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: timezone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());
  return {
    hours:   parseInt(parts.find((p) => p.type === "hour")?.value   ?? "0") % 24,
    minutes: parseInt(parts.find((p) => p.type === "minute")?.value ?? "0"),
  };
}

export type HourQuality = "working" | "early" | "evening" | "night";

export function getHourQuality(h: number): HourQuality {
  if (h >= 9  && h < 18) return "working";
  if (h >= 7  && h < 9)  return "early";
  if (h >= 18 && h < 21) return "evening";
  return "night";
}
