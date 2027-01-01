const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^\+?\d{9,15}$/;

export function validateEmployee(body = {}) {
  const fieldNames = ["fullName", "email", "phone", "department", "designation"];
  const values = {};
  const errors = [];

  for (const fieldName of fieldNames) {
    const value = typeof body[fieldName] === "string" ? body[fieldName].trim() : "";
    if (!value) errors.push(`${fieldName} is required`);
    values[fieldName] = value;
  }

  values.email = values.email.toLowerCase();
  values.phone = values.phone.replace(/\s/g, "");

  if (values.email && !emailPattern.test(values.email)) errors.push("Email is not valid");
  if (values.phone && !phonePattern.test(values.phone)) errors.push("Phone number is not valid");

  return { values, errors };
}