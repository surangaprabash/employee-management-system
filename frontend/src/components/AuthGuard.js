"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";
import { getHomePath } from "@/lib/paths";

export default function AuthGuard({ role, links, children }) {
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    apiRequest("/auth/me")
      .then((data) => {
        if (data.user.mustChangePassword || data.user.role !== role) {
          router.replace(getHomePath(data.user));
        } else {
          setUser(data.user);
        }
      })
      .catch(() => router.replace("/login"));
  }, [role, router]);

  async function handleLogout() {
    await apiRequest("/auth/logout", { method: "POST" });
    router.replace("/login");
  }

  if (!user) return <p className="p-6">Loading...</p>;

  return (
    <>
      <header className="flex flex-wrap items-center justify-between gap-3 bg-white px-4 py-3 shadow">
        <nav className="flex gap-4">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="font-medium text-blue-700">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3 text-sm">
          <span>{user.fullName}</span>
          <button onClick={handleLogout} className="rounded-md border px-3 py-1">
            Logout
          </button>
        </div>
      </header>
      <main className="mx-auto max-w-5xl p-4">{children}</main>
    </>
  );
}