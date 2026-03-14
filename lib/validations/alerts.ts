import { z } from "zod";

const alertSeveritySchema = z.enum(["critical", "warning", "info"]);
const alertStatusSchema = z.enum(["open", "resolved"]);
const metricTypeSchema = z.enum([
  "latency_ms",
  "throughput_mbps",
  "packet_loss_pct",
  "jitter_ms",
]);
const uuidSchema = z.string().uuid("Invalid identifier.");

export const createAlertSchema = z.object({
  currentValue: z.coerce.number(),
  metricType: metricTypeSchema,
  nodeId: uuidSchema,
  severity: alertSeveritySchema,
  summary: z.string().trim().min(8, "Summary must be at least 8 characters."),
  thresholdValue: z.coerce.number(),
  title: z.string().trim().min(4, "Title must be at least 4 characters."),
});

export const updateAlertStatusSchema = z.object({
  alertId: uuidSchema,
  status: alertStatusSchema,
});

export const deleteAlertSchema = z.object({
  alertId: uuidSchema,
});
