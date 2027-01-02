const timeZone = "Asia/Colombo";

export function formatTime(dateText) {
  if (!dateText) return "-";
  return new Date(dateText).toLocaleTimeString("en-US", { timeZone, hour: "2-digit", minute: "2-digit" });
}

export function formatDuration(totalMinutes) {
  return `${Math.floor(totalMinutes / 60)}h ${totalMinutes % 60}m`;
}

export function getCurrentMonth() {
  return new Intl.DateTimeFormat("en-CA", { timeZone }).format(new Date()).slice(0, 7);
}