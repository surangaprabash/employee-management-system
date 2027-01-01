import jwt from "jsonwebtoken";
import User from "../models/User.js";

export async function requireLogin(request, response, next) {
  let payload;
  try {
    payload = jwt.verify(request.cookies.token, process.env.JWT_SECRET);
  } catch {
    return response.status(401).json({ message: "Please log in" });
  }

  const user = await User.findById(payload.userId);
  if (!user || !user.isActive) {
    return response.status(401).json({ message: "Please log in" });
  }

  request.user = user;
  next();
}

export function requireRole(role) {
  return (request, response, next) => {
    if (request.user.role !== role) {
      return response.status(403).json({ message: "Access denied" });
    }
    next();
  };
}

export function requirePasswordChanged(request, response, next) {
  if (request.user.mustChangePassword) {
    return response.status(403).json({ message: "Change your temporary password first" });
  }
  next();
}