import AttendanceSession from "../models/AttendanceSession.js";
import { getWorkDate, getShiftName } from "../utils/dateTime.js";
import { formatSession } from "../utils/formatSession.js";

export async function checkIn(request, response) {
  const openSession = await AttendanceSession.findOne({ employee: request.user._id, status: "open" });

  if (openSession) {
    const message =
      openSession.workDate < getWorkDate()
        ? "You have an incomplete session. Please contact the admin"
        : "You are already checked in";
    return response.status(409).json({ message });
  }

  const now = new Date();
  try {
    const session = await AttendanceSession.create({
      employee: request.user._id,
      workDate: getWorkDate(now),
      shift: getShiftName(now),
      checkInAt: now,
    });
    response.status(201).json({ session: formatSession(session) });
  } catch (error) {
    // Two check-in requests arrived at the same time
    if (error.code === 11000) {
      return response.status(409).json({ message: "You are already checked in" });
    }
    throw error;
  }
}

export async function checkOut(request, response) {
  const session = await AttendanceSession.findOneAndUpdate(
    { employee: request.user._id, status: "open", workDate: getWorkDate() },
    { checkOutAt: new Date(), status: "completed" },
    { returnDocument: "after" }
  );

  if (!session) {
    return response.status(409).json({ message: "No active check-in for today" });
  }
  response.json({ session: formatSession(session) });
}

export async function getToday(request, response) {
  const employee = request.user._id;
  const sessions = await AttendanceSession.find({ employee, workDate: getWorkDate() }).sort({ checkInAt: 1 });
  const openSession = await AttendanceSession.findOne({ employee, status: "open" });

  response.json({
    sessions: sessions.map(formatSession),
    openSession: openSession ? formatSession(openSession) : null,
  });
}

export async function getHistory(request, response) {
  const sessions = await AttendanceSession.find({ employee: request.user._id }).sort({ checkInAt: -1 });
  response.json({ sessions: sessions.map(formatSession) });
}