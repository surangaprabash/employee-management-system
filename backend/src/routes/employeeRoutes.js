import { Router } from "express";
import {
  listEmployees,
  getEmployee,
  createEmployee,
  updateEmployee,
  updateEmployeeStatus,
} from "../controllers/employeeController.js";
import { requireLogin, requirePasswordChanged, requireRole } from "../middleware/auth.js";

const router = Router();

router.use(requireLogin, requirePasswordChanged, requireRole("admin"));

router.get("/", listEmployees);
router.post("/", createEmployee);
router.get("/:id", getEmployee);
router.put("/:id", updateEmployee);
router.patch("/:id/status", updateEmployeeStatus);

export default router;