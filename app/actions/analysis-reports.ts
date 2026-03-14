"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  deleteAnalysisReportSchema,
  updateAnalysisReportRiskSchema,
} from "@/lib/validations/analysis";

function revalidateOperationalRoutes() {
  revalidatePath("/analysis");
  revalidatePath("/dashboard");
  revalidatePath("/reports");
}

export async function updateAnalysisReportRiskAction(formData: FormData) {
  const result = updateAnalysisReportRiskSchema.safeParse({
    reportId: formData.get("reportId"),
    riskLevel: formData.get("riskLevel"),
  });

  if (!result.success) {
    return;
  }

  const supabase = await createSupabaseServerClient();
  await supabase
    .from("analysis_reports")
    .update({
      risk_level: result.data.riskLevel,
    })
    .eq("id", result.data.reportId);

  revalidateOperationalRoutes();
}

export async function deleteAnalysisReportAction(formData: FormData) {
  const result = deleteAnalysisReportSchema.safeParse({
    reportId: formData.get("reportId"),
  });

  if (!result.success) {
    return;
  }

  const supabase = await createSupabaseServerClient();
  await supabase.from("analysis_reports").delete().eq("id", result.data.reportId);
  revalidateOperationalRoutes();
}
