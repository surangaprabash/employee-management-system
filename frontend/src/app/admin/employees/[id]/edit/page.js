"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import EmployeeForm from "@/components/EmployeeForm";
import { apiRequest } from "@/lib/api";

export default function EditEmployeePage() {
  const { id } = useParams();
  const router = useRouter();
  const [employee, setEmployee] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    apiRequest(`/employees/${id}`)
      .then((data) => setEmployee(data.employee))
      .catch((error) => setErrorMessage(error.message));
  }, [id]);

  async function updateEmployee(values) {
    await apiRequest(`/employees/${id}`, { method: "PUT", body: values });
    router.push(`/admin/employees/${id}`);
  }

  if (errorMessage) return <p className="text-red-600">{errorMessage}</p>;
  if (!employee) return <p>Loading...</p>;

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">Edit Employee</h1>
      <EmployeeForm initialValues={employee} submitLabel="Save changes" onSubmit={updateEmployee} />
    </div>
  );
}