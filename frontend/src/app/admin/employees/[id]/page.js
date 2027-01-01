"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import StatusBadge from "@/components/StatusBadge";
import { apiRequest } from "@/lib/api";

export default function EmployeeProfilePage() {
  const { id } = useParams();
  const [employee, setEmployee] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    apiRequest(`/employees/${id}`)
      .then((data) => setEmployee(data.employee))
      .catch((error) => setErrorMessage(error.message));
  }, [id]);

  async function toggleStatus() {
    const action = employee.isActive ? "deactivate" : "activate";
    if (!window.confirm(`Do you want to ${action} this employee?`)) return;

    try {
      const data = await apiRequest(`/employees/${id}/status`, {
        method: "PATCH",
        body: { isActive: !employee.isActive },
      });
      setEmployee(data.employee);
    } catch (error) {
      setErrorMessage(error.message);
    }
  }

  if (errorMessage) return <p className="text-red-600">{errorMessage}</p>;
  if (!employee) return <p>Loading...</p>;

  const details = [
    ["Employee ID", employee.employeeId],
    ["Email", employee.email],
    ["Phone", employee.phone],
    ["Department", employee.department],
    ["Designation", employee.designation],
  ];

  return (
    <div className="max-w-lg space-y-4 rounded-lg bg-white p-6 shadow">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">{employee.fullName}</h1>
        <StatusBadge isActive={employee.isActive} />
      </div>
      <dl className="space-y-2">
        {details.map(([label, value]) => (
          <div key={label}>
            <dt className="text-sm text-gray-500">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div className="flex gap-3">
        <Link href={`/admin/employees/${id}/edit`} className="rounded-md bg-blue-600 px-4 py-2 text-white">
          Edit
        </Link>
        <button onClick={toggleStatus} className="rounded-md border px-4 py-2">
          {employee.isActive ? "Deactivate" : "Activate"}
        </button>
      </div>
    </div>
  );
}