import { getWorkDate } from "./dateTime.js";

export function formatSession(session) {
  const isIncomplete = session.status === "open" && session.workDate < getWorkDate();
  const workedMilliseconds =
    session.status === "completed" ? session.checkOutAt - session.checkInAt : 0;

  return {
    id: session._id,
    workDate: session.workDate,
    shift: session.shift,
    checkInAt: session.checkInAt,
    checkOutAt: session.checkOutAt,
    status: isIncomplete ? "incomplete" : session.status,
    workedMinutes: Math.floor(workedMilliseconds / 60000),
  };
}