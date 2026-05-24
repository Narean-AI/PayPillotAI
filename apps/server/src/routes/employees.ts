import { Router } from "express";
import { authenticateRequest } from "../auth";
import { employees, getEmployeePayroll } from "../store";

export const employeesRouter = Router();

employeesRouter.get("/", authenticateRequest, (_request, response) => {
  return response.json({ employees });
});

employeesRouter.get("/:employeeId/payroll", authenticateRequest, (request, response) => {
  const payroll = getEmployeePayroll(String(request.params.employeeId));
  if (!payroll) {
    return response.status(404).json({ message: "Payroll slip not found" });
  }

  return response.json({ payroll });
});
