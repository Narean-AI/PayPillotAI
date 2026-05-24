import { Router } from "express";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { findUserByEmail, getPublicProfile } from "../store";
import { signToken } from "../auth";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const authRouter = Router();

authRouter.post("/login", (request, response) => {
  const parsed = loginSchema.safeParse(request.body);
  if (!parsed.success) {
    return response.status(400).json({ message: "Invalid login payload", issues: parsed.error.issues });
  }

  const user = findUserByEmail(parsed.data.email);
  if (!user) {
    return response.status(401).json({ message: "Invalid credentials" });
  }

  const passwordMatches = bcrypt.compareSync(parsed.data.password, user.passwordHash);
  if (!passwordMatches) {
    return response.status(401).json({ message: "Invalid credentials" });
  }

  const profile = getPublicProfile(user);
  const token = signToken(profile);

  return response.json({ token, profile });
});

authRouter.get("/demo-accounts", (_request, response) => {
  return response.json({
    admin: { email: "admin@paypilot.ai", password: "Admin@123" },
    employee: { email: "employee@paypilot.ai", password: "Employee@123" },
  });
});
