"use client";

import { useState } from "react";
import FormInput from "@/components/FormInput";

const fields = [
  { name: "fullName", label: "Full name" },
  { name: "email", label: "Email", type: "email" },
  { name: "phone", label: "Phone number", type: "tel" },
  { name: "department", label: "Department" },
  { name: "designation", label: "Designation" },
];

export default function EmployeeForm({ initialValues = {}, submitLabel, onSubmit }) {
  const [errorMessage, setErrorMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage("");
    setIsSaving(true);

    try {
      await onSubmit(Object.fromEntries(new FormData(event.target)));
    } catch (error) {
      setErrorMessage(error.message);
    }
    setIsSaving(false);
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-lg space-y-4 rounded-lg bg-white p-6 shadow">
      {fields.map((field) => (
        <FormInput key={field.name} {...field} defaultValue={initialValues[field.name]} required />
      ))}
      {errorMessage && <p className="text-sm text-red-600">{errorMessage}</p>}
      <button disabled={isSaving} className="rounded-md bg-blue-600 px-4 py-2 text-white disabled:opacity-50">
        {isSaving ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}