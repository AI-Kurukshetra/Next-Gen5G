"use server";

import { revalidatePath } from "next/cache";
import { executePredefinedTest } from "@/lib/data/tests-runner";
import { runPredefinedTestSchema } from "@/lib/validations/tests";
import type { RunTestFormState } from "@/types/tests";

function createActionTimestamp() {
  return new Date().toISOString();
}

export async function runPredefinedTestAction(
  _previousState: RunTestFormState,
  formData: FormData,
): Promise<RunTestFormState> {
  const result = runPredefinedTestSchema.safeParse({
    nodeId: formData.get("nodeId"),
    testCaseId: formData.get("testCaseId"),
  });

  if (!result.success) {
    return {
      fieldErrors: result.error.flatten().fieldErrors,
      message: "Select a node and test case to continue.",
      status: "validation_error",
    };
  }

  const executedAt = createActionTimestamp();
  const executionResult = await executePredefinedTest({
    executedAt,
    nodeId: result.data.nodeId,
    testCaseId: result.data.testCaseId,
  });

  if (!executionResult.ok) {
    return {
      fieldErrors: {},
      message: executionResult.value.errorMessage,
      status: "server_error",
      submittedAt: executedAt,
    };
  }

  revalidatePath("/tests");

  return {
    fieldErrors: {},
    message: `${executionResult.value.testName} ${executionResult.value.status.toUpperCase()} on ${executionResult.value.nodeName}.`,
    status: "success",
    submittedAt: executedAt,
  };
}
