export function getHomePath(user) {
  if (user.mustChangePassword) return "/change-password";
  return user.role === "admin" ? "/admin/employees" : "/employee/attendance";
}