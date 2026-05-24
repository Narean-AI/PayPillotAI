import { useEffect, useMemo, useState } from "react";
import { currencyFormatter } from "@paypilot/shared";
import { fetchDashboard, login, type AppUser, type DashboardSnapshot } from "./api";

const demoAccounts = {
  admin: { email: "admin@paypilot.ai", password: "Admin@123" },
  employee: { email: "employee@paypilot.ai", password: "Employee@123" },
};

const initialSnapshot: DashboardSnapshot = {
  metrics: {
    totalEmployees: 5,
    monthlyPayrollExpense: 560000,
    attendanceRate: 96.4,
    payrollAccuracy: 99.2,
  },
  employees: [],
  payrolls: [],
  departments: [],
  alerts: [],
  aiInsights: [],
};

export default function App() {
  const [selectedRole, setSelectedRole] = useState<"admin" | "employee">("admin");
  const [email, setEmail] = useState(demoAccounts.admin.email);
  const [password, setPassword] = useState(demoAccounts.admin.password);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [user, setUser] = useState<AppUser | null>(null);
  const [token, setToken] = useState(() => localStorage.getItem("paypilot-token") ?? "");
  const [snapshot, setSnapshot] = useState<DashboardSnapshot>(initialSnapshot);

  useEffect(() => {
    if (!token) {
      return;
    }

    fetchDashboard(token)
      .then((data) => setSnapshot(data))
      .catch(() => {
        localStorage.removeItem("paypilot-token");
        setToken("");
        setUser(null);
      });
  }, [token]);

  const headline = useMemo(() => {
    return selectedRole === "admin"
      ? "Automate payroll, approvals, and analytics from one command center."
      : "Check your attendance, salary history, and payslips in one place.";
  }, [selectedRole]);

  async function handleLogin(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const result = await login(email, password);
      localStorage.setItem("paypilot-token", result.token);
      setUser(result.profile);
      setToken(result.token);
    } catch (loginError) {
      setError(loginError instanceof Error ? loginError.message : "Unable to sign in");
    } finally {
      setLoading(false);
    }
  }

  function useDemoAccount(role: "admin" | "employee") {
    setSelectedRole(role);
    setEmail(demoAccounts[role].email);
    setPassword(demoAccounts[role].password);
  }

  function logout() {
    localStorage.removeItem("paypilot-token");
    setUser(null);
    setToken("");
    setSnapshot(initialSnapshot);
  }

  const activeSnapshot = snapshot ?? initialSnapshot;
  const maxSpend = Math.max(...activeSnapshot.departments.map((item) => item.salarySpend), 1);

  return (
    <div className="min-h-screen text-white">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col gap-8 px-4 py-6 md:px-8 lg:px-10">
        <header className="flex flex-col gap-4 rounded-[28px] border border-white/10 bg-white/5 p-5 shadow-2xl shadow-black/20 backdrop-blur-xl lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="text-xs uppercase tracking-[0.4em] text-amber-200/70">PayPilot AI</div>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Payroll that behaves like software, not spreadsheets.
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-slate-300 md:text-base">{headline}</p>
          </div>
          <div className="flex flex-wrap gap-3 text-sm text-slate-300">
            <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3">Secure JWT login</div>
            <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3">AI anomaly checks</div>
            <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3">Payslip automation</div>
          </div>
        </header>

        {!user ? (
          <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <section className="rounded-[30px] border border-white/10 bg-[rgba(12,17,34,0.86)] p-6 shadow-2xl shadow-black/30 backdrop-blur-xl md:p-8">
              <div className="grid gap-4 md:grid-cols-3">
                {[
                  { label: "Total employees", value: "120+", detail: "Scales from startup to enterprise" },
                  { label: "Salary processing", value: "Auto", detail: "Attendance, bonus, PF, tax" },
                  { label: "Delivery channels", value: "Email + WhatsApp", detail: "Download and push payslips" },
                ].map((item) => (
                  <article key={item.label} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                    <div className="text-sm text-slate-400">{item.label}</div>
                    <div className="mt-3 text-3xl font-semibold text-amber-200">{item.value}</div>
                    <p className="mt-2 text-sm text-slate-300">{item.detail}</p>
                  </article>
                ))}
              </div>

              <div className="mt-6 rounded-3xl border border-white/10 bg-gradient-to-br from-amber-500/20 via-orange-500/10 to-blue-500/10 p-6">
                <div className="text-xs uppercase tracking-[0.3em] text-amber-100/70">Why it stands out</div>
                <h2 className="mt-3 text-2xl font-semibold text-white">A demo product page with real payroll APIs behind it.</h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-200">
                  The dashboard combines employee records, attendance analytics, payroll summaries, and AI assistant hooks so you can extend it into
                  a hackathon-ready or final-year project without rebuilding the foundation.
                </p>
              </div>
            </section>

            <section className="rounded-[30px] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/30 backdrop-blur-xl md:p-8">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs uppercase tracking-[0.3em] text-slate-400">Sign in</div>
                  <h2 className="mt-2 text-2xl font-semibold text-white">Access admin or employee portal</h2>
                </div>
                <div className="rounded-full border border-amber-300/20 bg-amber-400/10 px-4 py-2 text-xs font-semibold text-amber-100">
                  Demo ready
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => useDemoAccount("admin")}
                  className={`rounded-2xl border px-4 py-3 text-sm transition ${
                    selectedRole === "admin"
                      ? "border-amber-300/50 bg-amber-400/15 text-amber-100"
                      : "border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
                  }`}
                >
                  Admin demo
                </button>
                <button
                  type="button"
                  onClick={() => useDemoAccount("employee")}
                  className={`rounded-2xl border px-4 py-3 text-sm transition ${
                    selectedRole === "employee"
                      ? "border-amber-300/50 bg-amber-400/15 text-amber-100"
                      : "border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
                  }`}
                >
                  Employee demo
                </button>
              </div>

              <form className="mt-5 space-y-4" onSubmit={handleLogin}>
                <label className="block text-sm text-slate-300">
                  Email
                  <input
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    type="email"
                    className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-amber-300/60"
                    placeholder="admin@paypilot.ai"
                  />
                </label>
                <label className="block text-sm text-slate-300">
                  Password
                  <input
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    type="password"
                    className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-amber-300/60"
                    placeholder="••••••••"
                  />
                </label>
                {error ? <p className="rounded-2xl border border-rose-400/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-100">{error}</p> : null}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-2xl bg-gradient-to-r from-amber-300 to-orange-500 px-4 py-3 font-semibold text-slate-950 shadow-lg shadow-orange-950/40 transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {loading ? "Signing in..." : "Launch dashboard"}
                </button>
              </form>

              <div className="mt-6 rounded-3xl border border-white/10 bg-black/20 p-4 text-sm text-slate-300">
                Demo accounts are preloaded in the backend, and the frontend will automatically pull dashboard data after login.
              </div>
            </section>
          </div>
        ) : (
          <main className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
            <section className="space-y-6">
              <div className="rounded-[30px] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/25 backdrop-blur-xl md:p-7">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <div className="text-xs uppercase tracking-[0.3em] text-amber-200/70">Signed in as {user.role}</div>
                    <h2 className="mt-2 text-3xl font-semibold text-white">Welcome back, {user.name}</h2>
                    <p className="mt-2 text-sm text-slate-300">{user.employee?.designation ?? "Manage payroll operations and analytics from here."}</p>
                  </div>
                  <button
                    type="button"
                    onClick={logout}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200 transition hover:bg-white/10"
                  >
                    Logout
                  </button>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-4">
                  {[
                    {
                      label: "Total employees",
                      value: activeSnapshot.metrics.totalEmployees.toString(),
                      detail: "Active payroll roster",
                    },
                    {
                      label: "Monthly payroll",
                      value: currencyFormatter.format(activeSnapshot.metrics.monthlyPayrollExpense),
                      detail: "Forecasted expense",
                    },
                    {
                      label: "Attendance rate",
                      value: `${activeSnapshot.metrics.attendanceRate}%`,
                      detail: "Present days vs working days",
                    },
                    {
                      label: "Payroll accuracy",
                      value: `${activeSnapshot.metrics.payrollAccuracy}%`,
                      detail: "Validated payouts",
                    },
                  ].map((metric) => (
                    <article key={metric.label} className="rounded-3xl border border-white/10 bg-slate-950/50 p-5">
                      <div className="text-sm text-slate-400">{metric.label}</div>
                      <div className="mt-3 text-2xl font-semibold text-white">{metric.value}</div>
                      <p className="mt-2 text-sm text-slate-300">{metric.detail}</p>
                    </article>
                  ))}
                </div>
              </div>

              <div className="grid gap-6 lg:grid-cols-2">
                <section className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/25 backdrop-blur-xl">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <div className="text-xs uppercase tracking-[0.3em] text-slate-400">Department spend</div>
                      <h3 className="mt-2 text-xl font-semibold text-white">Salary distribution by department</h3>
                    </div>
                    <div className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs text-slate-300">Monthly</div>
                  </div>
                  <div className="mt-6 space-y-4">
                    {activeSnapshot.departments.map((department) => (
                      <div key={department.name}>
                        <div className="flex items-center justify-between text-sm text-slate-300">
                          <span>{department.name}</span>
                          <span>{currencyFormatter.format(department.salarySpend)}</span>
                        </div>
                        <div className="mt-2 h-3 overflow-hidden rounded-full bg-white/10">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-amber-300 via-orange-400 to-pink-400"
                            style={{ width: `${(department.salarySpend / maxSpend) * 100}%` }}
                          />
                        </div>
                        <div className="mt-1 text-xs text-slate-500">{department.headcount} employees</div>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/25 backdrop-blur-xl">
                  <div className="text-xs uppercase tracking-[0.3em] text-slate-400">AI signals</div>
                  <h3 className="mt-2 text-xl font-semibold text-white">Predictive payroll intelligence</h3>
                  <div className="mt-6 space-y-4">
                    {activeSnapshot.aiInsights.map((insight) => (
                      <article key={insight.title} className="rounded-3xl border border-white/10 bg-slate-950/55 p-4">
                        <div className="flex items-center justify-between gap-4">
                          <div>
                            <div className="text-sm font-medium text-white">{insight.title}</div>
                            <p className="mt-1 text-sm text-slate-300">{insight.detail}</p>
                          </div>
                          <div className="rounded-2xl border border-amber-300/20 bg-amber-400/10 px-3 py-2 text-sm font-semibold text-amber-100">
                            {insight.value}
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              </div>
            </section>

            <aside className="space-y-6">
              <section className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/25 backdrop-blur-xl">
                <div className="text-xs uppercase tracking-[0.3em] text-slate-400">Alerts</div>
                <h3 className="mt-2 text-xl font-semibold text-white">Operational feed</h3>
                <div className="mt-4 space-y-3">
                  {activeSnapshot.alerts.map((alert) => (
                    <div key={alert} className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-slate-300">
                      {alert}
                    </div>
                  ))}
                </div>
              </section>

              <section className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/25 backdrop-blur-xl">
                <div className="text-xs uppercase tracking-[0.3em] text-slate-400">Payroll history</div>
                <h3 className="mt-2 text-xl font-semibold text-white">Latest payouts</h3>
                <div className="mt-4 space-y-4">
                  {activeSnapshot.payrolls.map((payroll) => {
                    const employee = activeSnapshot.employees.find((item) => item.id === payroll.employeeId);
                    return (
                      <article key={`${payroll.employeeId}-${payroll.month}`} className="rounded-3xl border border-white/10 bg-slate-950/50 p-4">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <div className="text-sm font-medium text-white">{employee?.name ?? payroll.employeeId}</div>
                            <div className="text-xs text-slate-400">{payroll.month}</div>
                          </div>
                          <div className="text-right">
                            <div className="text-xs text-slate-400">Net salary</div>
                            <div className="text-sm font-semibold text-emerald-300">{currencyFormatter.format(payroll.netSalary)}</div>
                          </div>
                        </div>
                        <div className="mt-3 text-xs text-slate-400">
                          Gross {currencyFormatter.format(payroll.grossSalary)} | {payroll.lineItems.length} line items
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>

              <section className="rounded-[28px] border border-white/10 bg-gradient-to-br from-amber-500/20 via-orange-500/10 to-blue-500/10 p-6 shadow-2xl shadow-black/25 backdrop-blur-xl">
                <div className="text-xs uppercase tracking-[0.3em] text-amber-100/70">Employee records</div>
                <h3 className="mt-2 text-xl font-semibold text-white">Quick roster</h3>
                <div className="mt-4 space-y-3">
                  {activeSnapshot.employees.slice(0, 4).map((employee) => (
                    <div key={employee.id} className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3">
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <div className="text-sm font-medium text-white">{employee.name}</div>
                          <div className="text-xs text-slate-400">
                            {employee.department} · {employee.designation}
                          </div>
                        </div>
                        <div className="text-right text-xs text-slate-300">{employee.status}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </aside>
          </main>
        )}
      </div>
    </div>
  );
}
