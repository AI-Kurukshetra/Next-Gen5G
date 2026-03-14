"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  createTestCaseSchema,
  deleteTestCaseSchema,
  updateTestCaseSchema,
} from "@/lib/validations/test-cases";
import type { CreateTestCaseFormState } from "@/types/tests";

function createActionTimestamp() {
  return new Date().toISOString();
}

function revalidateOperationalRoutes() {
  revalidatePath("/tests");
  revalidatePath("/dashboard");
  revalidatePath("/reports");
}

export async function createTestCaseAction(
  _previousState: CreateTestCaseFormState,
  formData: FormData,
): Promise<CreateTestCaseFormState> {
  const result = createTestCaseSchema.safeParse({
    category: formData.get("category"),
    description: formData.get("description"),
    estimatedDurationSeconds: formData.get("estimatedDurationSeconds"),
    name: formData.get("name"),
    passCondition: formData.get("passCondition"),
    passThreshold: formData.get("passThreshold"),
    slug: formData.get("slug"),
    targetMetric: formData.get("targetMetric"),
  });

  if (!result.success) {
    return {
      fieldErrors: result.error.flatten().fieldErrors,
      message: "Review the highlighted fields.",
      status: "validation_error",
    };
  }

  try {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.from("test_cases").insert({
      category: result.data.category,
      description: result.data.description,
      estimated_duration_seconds: result.data.estimatedDurationSeconds,
      name: result.data.name,
      pass_condition: result.data.passCondition,
      pass_threshold: result.data.passThreshold,
      slug: result.data.slug,
      target_metric: result.data.targetMetric,
    });

    if (error) {
      return {
        fieldErrors: {},
        message: "Unable to create test case. Ensure slug is unique.",
        status: "server_error",
        submittedAt: createActionTimestamp(),
      };
    }

    revalidateOperationalRoutes();

    return {
      fieldErrors: {},
      message: `${result.data.name} created successfully.`,
      status: "success",
      submittedAt: createActionTimestamp(),
    };
  } catch {
    return {
      fieldErrors: {},
      message: "Something went wrong while creating the test case.",
      status: "server_error",
      submittedAt: createActionTimestamp(),
    };
  }
}

export async function updateTestCaseAction(formData: FormData) {
  const result = updateTestCaseSchema.safeParse({
    isActive: formData.get("isActive"),
    passCondition: formData.get("passCondition"),
    passThreshold: formData.get("passThreshold"),
    testCaseId: formData.get("testCaseId"),
  });

  if (!result.success) {
    return;
  }

  const supabase = await createSupabaseServerClient();
  await supabase
    .from("test_cases")
    .update({
      is_active: result.data.isActive,
      pass_condition: result.data.passCondition,
      pass_threshold: result.data.passThreshold,
    })
    .eq("id", result.data.testCaseId);

  revalidateOperationalRoutes();
}

export async function deleteTestCaseAction(formData: FormData) {
  const result = deleteTestCaseSchema.safeParse({
    testCaseId: formData.get("testCaseId"),
  });

  if (!result.success) {
    return;
  }

  const supabase = await createSupabaseServerClient();
  await supabase.from("test_cases").delete().eq("id", result.data.testCaseId);
  revalidateOperationalRoutes();
}
