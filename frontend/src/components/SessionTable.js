import { formatDuration, formatTime } from "@/lib/format";

export default function SessionTable({ sessions }) {
  if (sessions.length === 0) return <p className="text-gray-500">No sessions found</p>;

  return (
    <div className="overflow-x-auto rounded-lg bg-white shadow">
      <table className="w-full whitespace-nowrap text-left text-sm">
        <thead className="border-b">
          <tr>
            {["Date", "Shift", "Check in", "Check out", "Hours", "Status"].map((heading) => (
              <th key={heading} className="p-3">{heading}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sessions.map((session) => (
            <tr key={session.id} className="border-b">
              <td className="p-3">{session.workDate}</td>
              <td className="p-3">{session.shift}</td>
              <td className="p-3">{formatTime(session.checkInAt)}</td>
              <td className="p-3">{formatTime(session.checkOutAt)}</td>
              <td className="p-3">{formatDuration(session.workedMinutes)}</td>
              <td className="p-3 capitalize">{session.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}