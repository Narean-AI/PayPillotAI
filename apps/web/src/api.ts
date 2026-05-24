const apiBase = import.meta.env.VITE_API_URL ?? "";

async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${apiBase}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
    ...init,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message ?? "Request failed");
  }

  return response.json() as Promise<T>;
}

export function login(email: string, password: string) {
  return requestJson<{ token: string; profile: AppUser }>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export function fetchDashboard(token: string) {
  return requestJson<DashboardSnapshot>("/api/dashboard", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}

export interface AppUser {
  id: string;
  email: string;
  role: "admin" | "employee";
  name: string;
  employee?: {
    id: string;
    name: string;
    email: string;
    department: string;
    designation: string;
    role: "admin" | "employee";
    salary: number;
    bankName: string;
    accountLast4: string;
    joinDate: string;
    status: string;
  };
}

export interface DashboardSnapshot {
  metrics: {
    totalEmployees: number;
    monthlyPayrollExpense: number;
    attendanceRate: number;
    payrollAccuracy: number;
  };
  employees: Array<{
    id: string;
    name: string;
    email: string;
    department: string;
    designation: string;
    role: string;
    salary: number;
    bankName: string;
    accountLast4: string;
    joinDate: string;
    status: string;
  }>;
  payrolls: Array<{
    employeeId: string;
    month: string;
    grossSalary: number;
    netSalary: number;
    lineItems: Array<{ label: string; amount: number; kind: "earning" | "deduction" }>;
  }>;
  departments: Array<{ name: string; salarySpend: number; headcount: number }>;
  alerts: string[];
  aiInsights: Array<{ title: string; value: string; detail: string }>;
}
