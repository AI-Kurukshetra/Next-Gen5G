"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  createNodeSchema,
  deleteNodeSchema,
  updateNodeSchema,
} from "@/lib/validations/nodes";
import type { CreateNodeFormState } from "@/types/nodes";

function createActionTimestamp() {
  return new Date().toISOString();
}

function revalidateOperationalRoutes() {
  revalidatePath("/nodes");
  revalidatePath("/dashboard");
  revalidatePath("/alerts");
  revalidatePath("/tests");
  revalidatePath("/analysis");
  revalidatePath("/reports");
}

export async function createNodeAction(
  _previousState: CreateNodeFormState,
  formData: FormData,
): Promise<CreateNodeFormState> {
  const result = createNodeSchema.safeParse({
    availabilityPct: formData.get("availabilityPct"),
    name: formData.get("name"),
    networkSlice: formData.get("networkSlice"),
    nodeType: formData.get("nodeType"),
    region: formData.get("region"),
    siteCode: formData.get("siteCode"),
    softwareVersion: formData.get("softwareVersion"),
    status: formData.get("status"),
    vendor: formData.get("vendor"),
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
    const { error } = await supabase.from("network_nodes").insert({
      availability_pct: result.data.availabilityPct,
      name: result.data.name,
      network_slice: result.data.networkSlice,
      node_type: result.data.nodeType,
      region: result.data.region,
      site_code: result.data.siteCode,
      software_version: result.data.softwareVersion,
      status: result.data.status,
      vendor: result.data.vendor,
    });

    if (error) {
      return {
        fieldErrors: {},
        message: "Unable to create node. Ensure site code is unique.",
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
      message: "Something went wrong while creating the node.",
      status: "server_error",
      submittedAt: createActionTimestamp(),
    };
  }
}

export async function updateNodeAction(formData: FormData) {
  const result = updateNodeSchema.safeParse({
    availabilityPct: formData.get("availabilityPct"),
    nodeId: formData.get("nodeId"),
    status: formData.get("status"),
  });

  if (!result.success) {
    return;
  }

  const supabase = await createSupabaseServerClient();
  await supabase
    .from("network_nodes")
    .update({
      availability_pct: result.data.availabilityPct,
      status: result.data.status,
    })
    .eq("id", result.data.nodeId);

  revalidateOperationalRoutes();
}

export async function deleteNodeAction(formData: FormData) {
  const result = deleteNodeSchema.safeParse({
    nodeId: formData.get("nodeId"),
  });

  if (!result.success) {
    return;
  }

  const supabase = await createSupabaseServerClient();
  await supabase.from("network_nodes").delete().eq("id", result.data.nodeId);
  revalidateOperationalRoutes();
}
