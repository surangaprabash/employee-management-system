"use client";

import { useEffect, useState } from "react";
import SessionTable from "@/components/SessionTable";
import { apiRequest } from "@/lib/api";
import { formatDuration, getCurrentMonth } from "@/lib/format";

export default function ReportsPage() {
  const [employees, setEmployees] = useState([]);
  const [employeeId, setEmployeeId] = useState("");
  const [month, setMonth] = useState(getCurrentMonth());
  const [report, setReport] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    apiRequest("/employees")
      .then((data) => setEmployees(data.employees))
      .catch((error) => setErrorMessage(error.message));
  }, []);

  useEffect(() => {
    let isOutdated = false;
    setReport(null);
    setErrorMessage("");

    if (employeeId && month) {
      apiRequest(`/attendance/report/${employeeId}?month=${month}`)
        .then((data) => {
          if (!isOutdated) setReport(data);
        })
        .catch((error) => setErrorMessage(error.message));
    }

    return () => {
      isOutdated = true;
    };
  }, [employeeId, month]);

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">Monthly Report</h1>

      <div className="flex flex-wrap gap-3">
        <select value={employeeId} onChange={(event) => setEmployeeId(event.target.value)} className="rounded-md border bg-white px-3 py-2">
          <option value="">Select employee</option>
          {employees.map((employee) => (
            <option key={employee._id} value={employee._id}>
              {employee.employeeId} - {employee.fullName}
            </option>
          ))}
        </select>
        <input type="month" value={month} onChange={(event) => setMonth(event.target.value)} className="rounded-md border bg-white px-3 py-2" />
      </div>
      {errorMessage && <p className="text-red-600">{errorMessage}</p>}

      {report && (
        <>
          <p className="rounded-lg bg-blue-100 p-4 font-bold">
            Total for the month: {formatDuration(report.totalMinutes)}
          </p>
          {report.days.length === 0 && <p className="text-gray-500">No attendance in this month</p>}
          {report.days.map((day) => (
            <section key={day.date} className="space-y-2">
              <h2 className="font-bold">{day.date} - {formatDuration(day.totalMinutes)}</h2>
              <SessionTable sessions={day.sessions} />
            </section>
          ))}
        </>
      )}
    </div>
  );
}