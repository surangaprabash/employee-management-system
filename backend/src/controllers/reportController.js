import mongoose from "mongoose";
import User from "../models/User.js";
import AttendanceSession from "../models/AttendanceSession.js";
import { getWorkDate } from "../utils/dateTime.js";
import { formatSession } from "../utils/formatSession.js";

export async function getMonthlyReport(request, response) {
  const { employeeId } = request.params;
  const month = String(request.query.month ?? "");

  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) {
    return response.status(400).json({ message: "Month must be in YYYY-MM format" });
  }

  const employee = mongoose.isValidObjectId(employeeId)
    ? await User.findOne({ _id: employeeId, role: "employee" })
    : null;
  if (!employee) return response.status(404).json({ message: "Employee not found" });

  const sessions = await AttendanceSession.find({
    employee: employee._id,
    workDate: { $gte: `${month}-01`, $lte: `${month}-31` },
  }).sort({ checkInAt: 1 });

  const days = {};
  let totalMinutes = 0;

  for (const session of sessions.map(formatSession)) {
    days[session.workDate] ??= { date: session.workDate, sessions: [], totalMinutes: 0 };
    days[session.workDate].sessions.push(session);
    days[session.workDate].totalMinutes += session.workedMinutes;
    totalMinutes += session.workedMinutes;
  }

  response.json({ employee, month, days: Object.values(days), totalMinutes });
}

export async function listIncompleteSessions(request, response) {
  const sessions = await AttendanceSession.find({ status: "open", workDate: { $lt: getWorkDate() } })
    .populate("employee", "employeeId fullName")
    .sort({ checkInAt: 1 });

  response.json({
    sessions: sessions.map((session) => ({ ...formatSession(session), employee: session.employee })),
  });
}

export async function resetSession(request, response) {
  const { sessionId } = request.params;
  const session = mongoose.isValidObjectId(sessionId)
    ? await AttendanceSession.findOneAndUpdate(
        { _id: sessionId, status: "open", workDate: { $lt: getWorkDate() } },
        { status: "reset" },
        { returnDocument: "after" }
      )
    : null;

  if (!session) return response.status(404).json({ message: "Incomplete session not found" });
  response.json({ session: formatSession(session) });
}