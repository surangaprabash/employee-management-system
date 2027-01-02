"use client";

import { useCallback, useEffect, useState } from "react";
import SessionTable from "@/components/SessionTable";
import { apiRequest } from "@/lib/api";

export default function AttendancePage() {
  const [today, setToday] = useState(null);
  const [history, setHistory] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const loadAttendance = useCallback(async () => {
    try {
      const [todayData, historyData] = await Promise.all([
        apiRequest("/attendance/today"),
        apiRequest("/attendance/history"),
      ]);
      setToday(todayData);
      setHistory(historyData.sessions);
    } catch (error) {
      setErrorMessage(error.message);
    }
  }, []);

  useEffect(() => {
    loadAttendance();
  }, [loadAttendance]);

  async function recordAttendance(action) {
    setErrorMessage("");
    setIsSaving(true);
    try {
      await apiRequest(`/attendance/${action}`, { method: "POST" });
    } catch (error) {
      setErrorMessage(error.message);
    }
    await loadAttendance();
    setIsSaving(false);
  }

  if (!today) return <p>{errorMessage || "Loading..."}</p>;

  const openStatus = today.openSession?.status;

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">Attendance</h1>

      {openStatus === "incomplete" && (
        <p className="rounded-md bg-yellow-100 p-3">
          You did not check out on {today.openSession.workDate}. Please contact the admin.
        </p>
      )}

      <div className="flex gap-3">
        <button
          onClick={() => recordAttendance("check-in")}
          disabled={isSaving || Boolean(openStatus)}
          className="rounded-md bg-green-600 px-6 py-3 text-white disabled:opacity-40"
        >
          Check in
        </button>
        <button
          onClick={() => recordAttendance("check-out")}
          disabled={isSaving || openStatus !== "open"}
          className="rounded-md bg-red-600 px-6 py-3 text-white disabled:opacity-40"
        >
          Check out
        </button>
      </div>
      {errorMessage && <p className="text-red-600">{errorMessage}</p>}

      <h2 className="font-bold">Today</h2>
      <SessionTable sessions={today.sessions} />

      <h2 className="font-bold">History</h2>
      <SessionTable sessions={history} />
    </div>
  );
}