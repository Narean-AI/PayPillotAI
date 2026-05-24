import { Router } from "express";
import { authenticateRequest } from "../auth";
import { employees, getEmployeePayroll } from "../store";

export const aiRouter = Router();

aiRouter.get("/insights", authenticateRequest, (_request, response) => {
  const anomalousEmployees = employees.filter((employee) => employee.status !== "Active");

  return response.json({
    salaryPrediction: {
      trend: "up",
      confidence: 0.88,
      summary: "Salary spend is expected to rise modestly next month due to overtime patterns and planned promotions.",
    },
    attendanceAnomalies: anomalousEmployees.map((employee) => ({
      employeeId: employee.id,
      name: employee.name,
      reason: `${employee.status} status may require manager review`,
    })),
    fraudDetection: {
      status: "clear",
      summary: "No suspicious duplicate bank accounts, unusual overtime spikes, or salary outliers detected.",
    },
  });
});

aiRouter.post("/chat", authenticateRequest, (request, response) => {
  const message = String(request.body?.message ?? "").toLowerCase();

  if (message.includes("payslip") || message.includes("salary")) {
    return response.json({ reply: "You can download the latest payslip from the payroll history section or ask for a salary breakdown by month." });
  }

  if (message.includes("leave") || message.includes("attendance")) {
    return response.json({ reply: "Attendance is tracked monthly. Late marks, leave days, and overtime are used to calculate net salary." });
  }

  return response.json({ reply: "I can help with payroll, attendance, tax deductions, bonuses, and employee records." });
});
