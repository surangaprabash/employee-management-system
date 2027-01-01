const timeZone = "Asia/Colombo";

// Returns the date in Sri Lanka as YYYY-MM-DD
export function getWorkDate(date = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone }).format(date);
}

export function getShiftName(date = new Date()) {
  const hour = Number(
    new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", hourCycle: "h23" }).format(date)
  );
  if (hour < 13) return "Morning";
  if (hour < 18) return "Afternoon";
  return "Evening";
}