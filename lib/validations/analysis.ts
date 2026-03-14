import { z } from "zod";

const riskLevelSchema = z.enum(["low", "medium", "high", "critical"]);
const uuidSchema = z.string().uuid("Invalid identifier.");

export const updateAnalysisReportRiskSchema = z.object({
  reportId: uuidSchema,
  riskLevel: riskLevelSchema,
});

export const deleteAnalysisReportSchema = z.object({
  reportId: uuidSchema,
});
