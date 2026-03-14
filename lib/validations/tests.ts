import { z } from "zod";

const requiredUuidSchema = (fieldLabel: string) =>
  z
    .string()
    .min(1, `Select a ${fieldLabel}.`)
    .uuid(`Invalid ${fieldLabel} selection.`);

export const runPredefinedTestSchema = z.object({
  nodeId: requiredUuidSchema("node"),
  testCaseId: requiredUuidSchema("test case"),
});
