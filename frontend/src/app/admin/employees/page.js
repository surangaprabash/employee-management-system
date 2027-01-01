"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import StatusBadge from "@/components/StatusBadge";
import { apiRequest } from "@/lib/api";

export default function EmployeesPage() {
  const [search, setSearch] = useState("");
  const [employees, setEmployees] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    // Ignore an older response if the search text has already changed
    let isOutdated = false;

    apiRequest(`/employees?search=${encodeURIComponent(search)}`)
      .then((data) => {
        if (!isOutdated) setEmployees(data.employees);
      })
      .catch((error) => setErrorMessage(error.message));

    return () => {
      isOutdated = true;
    };
  }, [search]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Employees</h1>
        <Link href="/admin/employees/new" className="rounded-md bg-blue-600 px-4 py-2 text-white">
          Add employee
        </Link>
      </div>

      <input
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search by name"
        className="w-full max-w-sm rounded-md border border-gray-300 bg-white px-3 py-2"
      />
      {errorMessage && <p className="text-red-600">{errorMessage}</p>}

      <div className="overflow-x-auto rounded-lg bg-white shadow">
        <table className="w-full text-left text-sm">
          <thead className="border-b">
            <tr>
              <th className="p-3">ID</th>
              <th className="p-3">Name</th>
              <th className="p-3">Department</th>
              <th className="p-3">Status</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((employee) => (
              <tr key={employee._id} className="border-b">
                <td className="p-3">{employee.employeeId}</td>
                <td className="p-3">{employee.fullName}</td>
                <td className="p-3">{employee.department}</td>
                <td className="p-3"><StatusBadge isActive={employee.isActive} /></td>
                <td className="p-3">
                  <Link href={`/admin/employees/${employee._id}`} className="text-blue-700">
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {employees.length === 0 && <p className="p-3 text-gray-500">No employees found</p>}
      </div>
    </div>
  );
}