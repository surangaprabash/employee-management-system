"use client";

import Link from "next/link";
import { useState } from "react";
import EmployeeForm from "@/components/EmployeeForm";
import { apiRequest } from "@/lib/api";

export default function NewEmployeePage() {
  const [result, setResult] = useState(null);

  async function createEmployee(values) {
    setResult(await apiRequest("/employees", { method: "POST", body: values }));
  }

  if (result) {
    return (
      <div className="max-w-lg space-y-3 rounded-lg bg-white p-6 shadow">
        <h1 className="text-xl font-bold">Employee created</h1>
        <p>{result.employee.employeeId} - {result.employee.fullName}</p>
        <p>Email: {result.employee.email}</p>
        <p>Temporary password: <code className="rounded bg-gray-100 px-2 py-1">{result.temporaryPassword}</code></p>
        <p className="text-sm text-red-600">Copy it now. It will not be shown again.</p>
        <Link href="/admin/employees" className="text-blue-700">Back to employees</Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">Add Employee</h1>
      <EmployeeForm submitLabel="Create employee" onSubmit={createEmployee} />
    </div>
  );
}