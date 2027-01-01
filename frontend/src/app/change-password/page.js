"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import FormInput from "@/components/FormInput";
import { apiRequest } from "@/lib/api";
import { getHomePath } from "@/lib/paths";

export default function ChangePasswordPage() {
  const router = useRouter();
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const { currentPassword, newPassword, confirmPassword } = Object.fromEntries(new FormData(event.target));

    if (newPassword !== confirmPassword) {
      setErrorMessage("New passwords do not match");
      return;
    }

    try {
      const data = await apiRequest("/auth/change-password", {
        method: "PATCH",
        body: { currentPassword, newPassword },
      });
      router.replace(getHomePath(data.user));
    } catch (error) {
      setErrorMessage(error.message);
    }
  }

  return (
    <main className="mx-auto mt-20 max-w-sm p-4">
      <form onSubmit={handleSubmit} className="space-y-4 rounded-lg bg-white p-6 shadow">
        <h1 className="text-xl font-bold">Change Password</h1>
        <FormInput label="Current password" name="currentPassword" type="password" required />
        <FormInput label="New password" name="newPassword" type="password" minLength={8} required />
        <FormInput label="Confirm new password" name="confirmPassword" type="password" required />
        {errorMessage && <p className="text-sm text-red-600">{errorMessage}</p>}
        <button className="w-full rounded-md bg-blue-600 py-2 text-white">Save password</button>
      </form>
    </main>
  );
}