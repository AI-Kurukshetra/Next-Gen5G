"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  createAlertSchema,
  deleteAlertSchema,
  updateAlertStatusSchema,
} from "@/lib/validations/alerts";
import type { CreateAlertFormState } from "@/types/alerts";

function createActionTimestamp() {
  return new Date().toISOString();
}

function revalidateOperationalRoutes() {
  revalidatePath("/alerts");
  revalidatePath("/dashboard");
  revalidatePath("/analysis");
  revalidatePath("/reports");
}

export async function createAlertAction(
  _previousState: CreateAlertFormState,
  formData: FormData,
): Promise<CreateAlertFormState> {
  const result = createAlertSchema.safeParse({
    currentValue: formData.get("currentValue"),
    metricType: formData.get("metricType"),
    nodeId: formData.get("nodeId"),
    severity: formData.get("severity"),
    summary: formData.get("summary"),
    thresholdValue: formData.get("thresholdValue"),
    title: formData.get("title"),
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
    const [nodeResponse, metricResponse] = await Promise.all([
      supabase
        .from("network_nodes")
        .select("id,network_slice")
        .eq("id", result.data.nodeId)
        .single(),
      supabase
        .from("network_metrics")
        .select("id")
        .eq("node_id", result.data.nodeId)
        .eq("metric_type", result.data.metricType)
        .order("recorded_at", { ascending: false })
        .limit(1),
    ]);

    if (nodeResponse.error || !nodeResponse.data || metricResponse.error) {
      return {
        fieldErrors: {},
        message: "Unable to validate node or metric context for this alert.",
        status: "server_error",
        submittedAt: createActionTimestamp(),
      };
    }

    const metricId = metricResponse.data?.[0]?.id;

    if (!metricId) {
      return {
        fieldErrors: {},
        message: "No metric sample found for selected node and metric type.",
        status: "server_error",
        submittedAt: createActionTimestamp(),
      };
    }

    const { error: insertError } = await supabase.from("network_alerts").insert({
      current_value: result.data.currentValue,
      metric_id: metricId,
      metric_type: result.data.metricType,
      network_slice: nodeResponse.data.network_slice,
      node_id: result.data.nodeId,
      severity: result.data.severity,
      status: "open",
      summary: result.data.summary,
      threshold_value: result.data.thresholdValue,
      title: result.data.title,
      triggered_at: createActionTimestamp(),
    });

    if (insertError) {
      return {
        fieldErrors: {},
        message: "Unable to create alert. Please try again.",
        status: "server_error",
        submittedAt: createActionTimestamp(),
      };
    }

    revalidateOperationalRoutes();

    return {
      fieldErrors: {},
      message: "Alert created successfully.",
      status: "success",
      submittedAt: createActionTimestamp(),
    };
  } catch {
    return {
      fieldErrors: {},
      message: "Something went wrong while creating the alert.",
      status: "server_error",
      submittedAt: createActionTimestamp(),
    };
  }
}

export async function updateAlertStatusAction(formData: FormData) {
  const result = updateAlertStatusSchema.safeParse({
    alertId: formData.get("alertId"),
    status: formData.get("status"),
  });

  if (!result.success) {
    return;
  }

  const supabase = await createSupabaseServerClient();
  await supabase
    .from("network_alerts")
    .update({
      resolved_at: result.data.status === "resolved" ? createActionTimestamp() : null,
      status: result.data.status,
    })
    .eq("id", result.data.alertId);

  revalidateOperationalRoutes();
}

export async function deleteAlertAction(formData: FormData) {
  const result = deleteAlertSchema.safeParse({
    alertId: formData.get("alertId"),
  });

  if (!result.success) {
    return;
  }

  const supabase = await createSupabaseServerClient();
  await supabase.from("network_alerts").delete().eq("id", result.data.alertId);
  revalidateOperationalRoutes();
}
