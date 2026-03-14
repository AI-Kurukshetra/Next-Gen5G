"use client";

import { useActionState, type ComponentProps } from "react";
import { useFormStatus } from "react-dom";
import {
  initialPhaseCheckFormState,
  submitPhaseCheckAction,
} from "@/app/actions/phase-one";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { usePhaseCheckToast } from "@/hooks/use-phase-check-toast";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button className="w-full sm:w-auto" disabled={pending} type="submit">
      {pending ? "Running server action..." : "Run readiness check"}
    </Button>
  );
}

type FormFieldProps = {
  id: "operatorName" | "contactEmail" | "targetNode";
  label: string;
  type?: ComponentProps<"input">["type"];
  placeholder: string;
  error?: string;
};

function FormField({
  id,
  label,
  type = "text",
  placeholder,
  error,
}: FormFieldProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} name={id} placeholder={placeholder} type={type} />
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
    </div>
  );
}

export function PhaseOneCheckForm() {
  const [state, formAction] = useActionState(
    submitPhaseCheckAction,
    initialPhaseCheckFormState,
  );
  const safeState = state ?? initialPhaseCheckFormState;
  const fieldErrors = safeState.fieldErrors ?? {};

  usePhaseCheckToast({
    ...initialPhaseCheckFormState,
    ...safeState,
    fieldErrors,
  });

  return (
    <form action={formAction} className="grid gap-4">
      <FormField
        id="operatorName"
        label="Operator or team"
        placeholder="NetOps West"
        error={fieldErrors.operatorName?.[0]}
      />
      <FormField
        id="contactEmail"
        label="Contact email"
        type="email"
        placeholder="noc@netpulse.ai"
        error={fieldErrors.contactEmail?.[0]}
      />
      <FormField
        id="targetNode"
        label="Target node"
        placeholder="BLR-UPF-07"
        error={fieldErrors.targetNode?.[0]}
      />

      <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <SubmitButton />
        <p className="text-sm text-muted-foreground">
          Validates with Zod, executes on the server, and stores a readiness placeholder cookie.
        </p>
      </div>

      {safeState.status === "error" ? (
        <p className="text-sm text-destructive">{safeState.message}</p>
      ) : null}
    </form>
  );
}
