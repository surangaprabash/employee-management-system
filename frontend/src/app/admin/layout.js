import AuthGuard from "@/components/AuthGuard";

const links = [
  { href: "/admin/employees", label: "Employees" },
  { href: "/admin/reports", label: "Reports" },
  { href: "/admin/incomplete", label: "Incomplete" },
];

export default function AdminLayout({ children }) {
  return <AuthGuard role="admin" links={links}>{children}</AuthGuard>;
}