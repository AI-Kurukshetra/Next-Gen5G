export type PhaseCheckFieldErrors = Partial<
  Record<"operatorName" | "contactEmail" | "targetNode", string[]>
>;

export type PhaseCheckFormState = {
  status: "idle" | "error" | "success";
  message: string;
  fieldErrors: PhaseCheckFieldErrors;
  lastSubmittedAt?: string;
};
