import dns from "node:dns";
import mongoose from "mongoose";

// Use Google DNS so the MongoDB Atlas address can be resolved
dns.setServers(["8.8.8.8", "8.8.4.4"]);

export async function connectDatabase() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("MongoDB connected");
}