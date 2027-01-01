import AuthGuard from "@/components/AuthGuard";

const links = [{ href: "/admin/employees", label: "Employees" }];

export default function AdminLayout({ children }) {
  return <AuthGuard role="admin" links={links}>{children}</AuthGuard>;
}