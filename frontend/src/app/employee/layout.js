import AuthGuard from "@/components/AuthGuard";

const links = [{ href: "/employee/attendance", label: "Attendance" }];

export default function EmployeeLayout({ children }) {
  return <AuthGuard role="employee" links={links}>{children}</AuthGuard>;
}