"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import FormInput from "@/components/FormInput";
import { apiRequest } from "@/lib/api";
import { getHomePath } from "@/lib/paths";

export default function LoginPage() {
  const router = useRouter();
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      const formValues = Object.fromEntries(new FormData(event.target));
      const data = await apiRequest("/auth/login", { method: "POST", body: formValues });
      router.replace(getHomePath(data.user));
    } catch (error) {
      setErrorMessage(error.message);
      setIsSubmitting(false);
    }
  }

  return (
    <main className="mx-auto mt-20 max-w-sm p-4">
      <form onSubmit={handleSubmit} className="space-y-4 rounded-lg bg-white p-6 shadow">
        <h1 className="text-xl font-bold">Employee Management System</h1>
        <FormInput label="Email" name="email" type="email" required />
        <FormInput label="Password" name="password" type="password" required />
        {errorMessage && <p className="text-sm text-red-600">{errorMessage}</p>}
        <button disabled={isSubmitting} className="w-full rounded-md bg-blue-600 py-2 text-white disabled:opacity-50">
          {isSubmitting ? "Logging in..." : "Login"}
        </button>
      </form>
    </main>
  );
}