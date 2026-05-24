export type Role = "admin" | "employee";

export type Department =
  | "Engineering"
  | "Sales"
  | "Human Resources"
  | "Finance"
  | "Operations";

export interface Employee {
  id: string;
  name: string;
  email: string;
  department: Department;
  designation: string;
  role: Role;
  salary: number;
  bankName: string;
  accountLast4: string;
  joinDate: string;
  status: "Active" | "On Leave" | "Inactive";
}

export interface AttendanceRecord {
  employeeId: string;
  presentDays: number;
  lateMarks: number;
  overtimeHours: number;
  leaveDays: number;
  month: string;
}

export interface PayrollLineItem {
  label: string;
  amount: number;
  kind: "earning" | "deduction";
}

export interface PayrollSlip {
  employeeId: string;
  month: string;
  grossSalary: number;
  netSalary: number;
  lineItems: PayrollLineItem[];
}

export interface DashboardMetrics {
  totalEmployees: number;
  monthlyPayrollExpense: number;
  attendanceRate: number;
  payrollAccuracy: number;
}

export const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function calculateNetSalary(payroll: PayrollSlip): number {
  return payroll.lineItems.reduce((total, item) => {
    return item.kind === "earning" ? total + item.amount : total - item.amount;
  }, payroll.grossSalary);
}
