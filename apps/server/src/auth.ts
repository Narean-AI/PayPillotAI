import jwt from "jsonwebtoken";
import type { Request, Response, NextFunction } from "express";

const jwtSecret = process.env.JWT_SECRET ?? "paypilot-development-secret";

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: "admin" | "employee";
    name: string;
    employeeId?: string;
  };
}

export function signToken(payload: AuthenticatedRequest["user"]): string {
  return jwt.sign(payload ?? {}, jwtSecret, { expiresIn: "12h" });
}

export function authenticateRequest(
  request: AuthenticatedRequest,
  response: Response,
  next: NextFunction,
) {
  const header = request.headers.authorization;
  if (!header?.startsWith("Bearer ")) {
    return response.status(401).json({ message: "Missing bearer token" });
  }

  try {
    const token = header.slice("Bearer ".length);
    request.user = jwt.verify(token, jwtSecret) as AuthenticatedRequest["user"];
    return next();
  } catch {
    return response.status(401).json({ message: "Invalid or expired token" });
  }
}
