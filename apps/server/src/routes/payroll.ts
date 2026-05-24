import { Router } from "express";
import { authenticateRequest } from "../auth";
import { payrolls } from "../store";

export const payrollRouter = Router();

payrollRouter.get("/", authenticateRequest, (_request, response) => {
  return response.json({ payrolls });
});
