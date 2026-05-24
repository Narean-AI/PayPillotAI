import { Router } from "express";
import { getDashboardSnapshot } from "../store";
import { authenticateRequest } from "../auth";

export const dashboardRouter = Router();

dashboardRouter.get("/", authenticateRequest, (_request, response) => {
  return response.json(getDashboardSnapshot());
});
