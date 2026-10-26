// Dates are edited in Namibian time (CAT, UTC+2, no daylight saving time).
const TZ = "Africa/Windhoek";
const OFFSET = "+02:00";

/** ISO date -> value for <input type="datetime-local"> ("2026-10-12T10:00") */
export function isoToLocalInput(iso?: string) {
  if (!iso) return "";
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  })
    .format(new Date(iso))
    .replace(" ", "T");
}

/** <input type="datetime-local"> value -> ISO date, or null if invalid */
export function localInputToIso(local: string) {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(local)) return null;
  const d = new Date(`${local}:00${OFFSET}`);
  return Number.isNaN(+d) ? null : d.toISOString();
}
