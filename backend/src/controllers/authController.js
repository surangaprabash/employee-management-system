import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const cookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
};

function toSafeUser(user) {
  const { _id, employeeId, fullName, email, role, mustChangePassword } = user;
  return { id: _id, employeeId, fullName, email, role, mustChangePassword };
}

export async function login(request, response) {
  const { email, password } = request.body ?? {};
  if (typeof email !== "string" || typeof password !== "string") {
    return response.status(400).json({ message: "Email and password are required" });
  }

  const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+passwordHash");
  const passwordMatches = user && (await bcrypt.compare(password, user.passwordHash));
  if (!passwordMatches || !user.isActive) {
    return response.status(401).json({ message: "Invalid email or password" });
  }

  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "8h" });
  response.cookie("token", token, { ...cookieOptions, maxAge: 8 * 60 * 60 * 1000 });
  response.json({ user: toSafeUser(user) });
}

export async function changePassword(request, response) {
  const { currentPassword, newPassword } = request.body ?? {};
  if (typeof currentPassword !== "string" || typeof newPassword !== "string") {
    return response.status(400).json({ message: "Both passwords are required" });
  }
  if (newPassword.length < 8 || newPassword.length > 64) {
    return response.status(400).json({ message: "New password must be 8 to 64 characters" });
  }
  if (newPassword === currentPassword) {
    return response.status(400).json({ message: "New password must be different" });
  }

  const user = await User.findById(request.user._id).select("+passwordHash");
  if (!(await bcrypt.compare(currentPassword, user.passwordHash))) {
    return response.status(400).json({ message: "Current password is wrong" });
  }

  user.passwordHash = await bcrypt.hash(newPassword, 10);
  user.mustChangePassword = false;
  await user.save();
  response.json({ user: toSafeUser(user) });
}

export function getCurrentUser(request, response) {
  response.json({ user: toSafeUser(request.user) });
}

export function logout(request, response) {
  response.clearCookie("token", cookieOptions);
  response.json({ message: "Logged out" });
}