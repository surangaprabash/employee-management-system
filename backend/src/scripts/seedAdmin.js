import bcrypt from "bcrypt";
import mongoose from "mongoose";
import { connectDatabase } from "../config/database.js";
import User from "../models/User.js";

const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

await connectDatabase();

if (await User.exists({ email: ADMIN_EMAIL.toLowerCase() })) {
  console.log("Admin already exists");
} else {
  await User.create({
    fullName: "System Admin",
    email: ADMIN_EMAIL,
    passwordHash: await bcrypt.hash(ADMIN_PASSWORD, 10),
    role: "admin",
    mustChangePassword: false,
  });
  console.log("Admin created");
}

await mongoose.disconnect();