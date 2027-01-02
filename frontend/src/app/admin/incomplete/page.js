"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";
import { formatTime } from "@/lib/format";

export default function IncompleteSessionsPage() {
  const [sessions, setSessions] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    apiRequest("/attendance/incomplete")
      .then((data) => setSessions(data.sessions))
      .catch((error) => setErrorMessage(error.message));
  }, []);

  async function resetSession(sessionId) {
    if (!window.confirm("Reset this session? Its hours will not be counted.")) return;
    try {
      await apiRequest(`/attendance/${sessionId}/reset`, { method: "PATCH" });
      setSessions((current) => current.filter((session) => session.id !== sessionId));
    } catch (error) {
      setErrorMessage(error.message);
    }
  }

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">Incomplete Sessions</h1>
      {errorMessage && <p className="text-red-600">{errorMessage}</p>}
      {sessions.length === 0 && <p className="text-gray-500">No incomplete sessions</p>}

      {sessions.map((session) => (
        <div key={session.id} className="flex items-center justify-between gap-3 rounded-lg bg-white p-4 shadow">
          <p>
            {session.employee?.employeeId} - {session.employee?.fullName}: {session.workDate}, checked in at {formatTime(session.checkInAt)}
          </p>
          <button onClick={() => resetSession(session.id)} className="rounded-md border px-4 py-2">
            Reset
          </button>
        </div>
      ))}
    </div>
  );
}