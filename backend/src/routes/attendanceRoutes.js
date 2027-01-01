import { Router } from "express";
import { checkIn, checkOut, getToday, getHistory } from "../controllers/attendanceController.js";
import { getMonthlyReport, listIncompleteSessions, resetSession } from "../controllers/reportController.js";
import { requireLogin, requirePasswordChanged, requireRole } from "../middleware/auth.js";

const router = Router();
const employeeOnly = requireRole("employee");
const adminOnly = requireRole("admin");

router.use(requireLogin, requirePasswordChanged);

router.post("/check-in", employeeOnly, checkIn);
router.post("/check-out", employeeOnly, checkOut);
router.get("/today", employeeOnly, getToday);
router.get("/history", employeeOnly, getHistory);

router.get("/report/:employeeId", adminOnly, getMonthlyReport);
router.get("/incomplete", adminOnly, listIncompleteSessions);
router.patch("/:sessionId/reset", adminOnly, resetSession);

export default router;