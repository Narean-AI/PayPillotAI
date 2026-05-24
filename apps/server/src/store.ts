import bcrypt from "bcryptjs";
import {
  type DashboardMetrics,
  type Department,
  type Employee,
  type PayrollSlip,
  currencyFormatter,
} from "@paypilot/shared";

export interface DemoUser {
  id: string;
  email: string;
  passwordHash: string;
  role: "admin" | "employee";
  employeeId?: string;
  name: string;
}

export interface DashboardSnapshot {
  metrics: DashboardMetrics;
  employees: Employee[];
  payrolls: PayrollSlip[];
  departments: Array<{ name: Department; salarySpend: number; headcount: number }>;
  alerts: string[];
  aiInsights: Array<{ title: string; value: string; detail: string }>;
}

export const employees: Employee[] = [
  {
    id: "emp-1001",
    name: "Asha Verma",
    email: "asha.verma@paypilot.ai",
    department: "Human Resources",
    designation: "HR Manager",
    role: "admin",
    salary: 98000,
    bankName: "HDFC Bank",
    accountLast4: "4821",
    joinDate: "2022-06-14",
    status: "Active",
  },
  {
    id: "emp-1002",
    name: "Meera Rao",
    email: "meera.rao@paypilot.ai",
    department: "Engineering",
    designation: "Senior Frontend Engineer",
    role: "employee",
    salary: 145000,
    bankName: "ICICI Bank",
    accountLast4: "9012",
    joinDate: "2021-11-03",
    status: "Active",
  },
  {
    id: "emp-1003",
    name: "Karan Shah",
    email: "karan.shah@paypilot.ai",
    department: "Finance",
    designation: "Payroll Analyst",
    role: "employee",
    salary: 112000,
    bankName: "Axis Bank",
    accountLast4: "7744",
    joinDate: "2023-01-09",
    status: "On Leave",
  },
  {
    id: "emp-1004",
    name: "Nikhil Iyer",
    email: "nikhil.iyer@paypilot.ai",
    department: "Operations",
    designation: "Operations Lead",
    role: "employee",
    salary: 121000,
    bankName: "SBI",
    accountLast4: "1108",
    joinDate: "2020-08-21",
    status: "Active",
  },
  {
    id: "emp-1005",
    name: "Priya Nair",
    email: "priya.nair@paypilot.ai",
    department: "Sales",
    designation: "Account Executive",
    role: "employee",
    salary: 104000,
    bankName: "HDFC Bank",
    accountLast4: "5580",
    joinDate: "2024-02-18",
    status: "Active",
  },
];

export const payrolls: PayrollSlip[] = [
  {
    employeeId: "emp-1002",
    month: "May 2026",
    grossSalary: 145000,
    netSalary: 132400,
    lineItems: [
      { label: "Base Pay", amount: 120000, kind: "earning" },
      { label: "Performance Bonus", amount: 15000, kind: "earning" },
      { label: "Overtime", amount: 12000, kind: "earning" },
      { label: "PF", amount: 7200, kind: "deduction" },
      { label: "Tax", amount: 7400, kind: "deduction" },
    ],
  },
  {
    employeeId: "emp-1003",
    month: "May 2026",
    grossSalary: 112000,
    netSalary: 102100,
    lineItems: [
      { label: "Base Pay", amount: 98000, kind: "earning" },
      { label: "Shift Allowance", amount: 8000, kind: "earning" },
      { label: "PF", amount: 5600, kind: "deduction" },
      { label: "Tax", amount: 6300, kind: "deduction" },
    ],
  },
  {
    employeeId: "emp-1005",
    month: "May 2026",
    grossSalary: 104000,
    netSalary: 95000,
    lineItems: [
      { label: "Base Pay", amount: 90000, kind: "earning" },
      { label: "Incentive", amount: 10000, kind: "earning" },
      { label: "PF", amount: 4800, kind: "deduction" },
      { label: "Tax", amount: 4200, kind: "deduction" },
    ],
  },
];

const users: DemoUser[] = [
  {
    id: "user-admin",
    email: "admin@paypilot.ai",
    passwordHash: bcrypt.hashSync("Admin@123", 10),
    role: "admin",
    employeeId: "emp-1001",
    name: "Asha Verma",
  },
  {
    id: "user-employee",
    email: "employee@paypilot.ai",
    passwordHash: bcrypt.hashSync("Employee@123", 10),
    role: "employee",
    employeeId: "emp-1002",
    name: "Meera Rao",
  },
];

export function findUserByEmail(email: string): DemoUser | undefined {
  return users.find((user) => user.email === email.toLowerCase());
}

export function findEmployeeById(employeeId: string): Employee | undefined {
  return employees.find((employee) => employee.id === employeeId);
}

export function getEmployeePayroll(employeeId: string): PayrollSlip | undefined {
  return payrolls.find((payroll) => payroll.employeeId === employeeId);
}

export function getDashboardSnapshot(): DashboardSnapshot {
  const totalPayroll = employees.reduce((sum, employee) => sum + employee.salary, 0);
  const attendanceRate = 96.4;

  const departments = [
    "Engineering",
    "Sales",
    "Human Resources",
    "Finance",
    "Operations",
  ].map((department) => {
    const departmentEmployees = employees.filter((employee) => employee.department === department);
    return {
      name: department as Department,
      salarySpend: departmentEmployees.reduce((sum, employee) => sum + employee.salary, 0),
      headcount: departmentEmployees.length,
    };
  });

  return {
    metrics: {
      totalEmployees: employees.length,
      monthlyPayrollExpense: totalPayroll,
      attendanceRate,
      payrollAccuracy: 99.2,
    },
    employees,
    payrolls,
    departments,
    alerts: [
      "1 employee flagged for attendance irregularity this week",
      "Payroll for 3 departments is scheduled for auto-dispatch today",
      `Estimated gross payroll this month is ${currencyFormatter.format(totalPayroll)}`,
    ],
    aiInsights: [
      {
        title: "Salary prediction",
        value: "+8.4%",
        detail: "Engineering compensation is trending upward based on overtime and performance bonus history.",
      },
      {
        title: "Anomaly risk",
        value: "Low",
        detail: "No duplicate bank accounts, salary spikes, or suspicious overtime patterns detected.",
      },
      {
        title: "HR chatbot readiness",
        value: "Online",
        detail: "Employees can ask about attendance, payslips, leave balances, and tax deductions.",
      },
    ],
  };
}

export function getPublicProfile(user: DemoUser) {
  const employee = user.employeeId ? findEmployeeById(user.employeeId) : undefined;

  return {
    id: user.id,
    email: user.email,
    role: user.role,
    name: user.name,
    employee,
  };
}
