import crypto from "node:crypto";
import bcrypt from "bcrypt";
import mongoose from "mongoose";
import User from "../models/User.js";
import Counter from "../models/Counter.js";
import { validateEmployee } from "../validators/employeeValidator.js";

async function generateEmployeeId() {
  const counter = await Counter.findByIdAndUpdate(
    "employeeId",
    { $inc: { sequence: 1 } },
    { returnDocument: "after", upsert: true }
  );
  return `E-${String(counter.sequence).padStart(3, "0")}`;
}

async function findEmployee(id) {
  if (!mongoose.isValidObjectId(id)) return null;
  return User.findOne({ _id: id, role: "employee" });
}

export async function listEmployees(request, response) {
  const search = String(request.query.search ?? "").trim();
  const filter = { role: "employee" };

  if (search) {
    // Escape special characters so the search text is treated as plain text
    const safeSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    filter.fullName = { $regex: safeSearch, $options: "i" };
  }

  const employees = await User.find(filter).sort({ employeeId: 1 });
  response.json({ employees });
}

export async function getEmployee(request, response) {
  const employee = await findEmployee(request.params.id);
  if (!employee) return response.status(404).json({ message: "Employee not found" });
  response.json({ employee });
}

export async function createEmployee(request, response) {
  const { values, errors } = validateEmployee(request.body);
  if (errors.length) return response.status(400).json({ message: errors.join(", ") });

  if (await User.exists({ email: values.email })) {
    return response.status(409).json({ message: "Email is already used" });
  }

  const temporaryPassword = crypto.randomBytes(9).toString("base64url");
  const employee = await User.create({
    ...values,
    employeeId: await generateEmployeeId(),
    passwordHash: await bcrypt.hash(temporaryPassword, 10),
  });

  const employeeData = employee.toObject();
  delete employeeData.passwordHash;

  // The temporary password is shown only once
  response.status(201).json({ employee: employeeData, temporaryPassword });
}

export async function updateEmployee(request, response) {
  const employee = await findEmployee(request.params.id);
  if (!employee) return response.status(404).json({ message: "Employee not found" });

  const { values, errors } = validateEmployee(request.body);
  if (errors.length) return response.status(400).json({ message: errors.join(", ") });

  if (await User.exists({ email: values.email, _id: { $ne: employee._id } })) {
    return response.status(409).json({ message: "Email is already used" });
  }

  employee.set(values);
  await employee.save();
  response.json({ employee });
}

export async function updateEmployeeStatus(request, response) {
  const { isActive } = request.body ?? {};
  if (typeof isActive !== "boolean") {
    return response.status(400).json({ message: "isActive must be true or false" });
  }

  const employee = await findEmployee(request.params.id);
  if (!employee) return response.status(404).json({ message: "Employee not found" });

  employee.isActive = isActive;
  await employee.save();
  response.json({ employee });
}