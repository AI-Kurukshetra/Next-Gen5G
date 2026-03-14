"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  signInSchema,
  signUpSchema,
} from "@/lib/validations/auth";
import type {
  SignInFormState,
  SignUpFormState,
} from "@/types/auth";

function createActionTimestamp() {
  return new Date().toISOString();
}

export async function submitSignInAction(
  _previousState: SignInFormState,
  formData: FormData,
): Promise<SignInFormState> {
  const result = signInSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!result.success) {
    return {
      fieldErrors: result.error.flatten().fieldErrors,
      message: "Review the highlighted fields and try again.",
      status: "validation_error",
    };
  }

  try {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.signInWithPassword(result.data);

    if (error) {
      return {
        fieldErrors: {},
        message: "Unable to sign in. Check your credentials and try again.",
        status: "server_error",
        submittedAt: createActionTimestamp(),
      };
    }
  } catch {
    return {
      fieldErrors: {},
      message: "Something went wrong while signing in.",
      status: "server_error",
      submittedAt: createActionTimestamp(),
    };
  }

  redirect("/dashboard");
}

export async function submitSignUpAction(
  _previousState: SignUpFormState,
  formData: FormData,
): Promise<SignUpFormState> {
  const result = signUpSchema.safeParse({
    confirmPassword: formData.get("confirmPassword"),
    email: formData.get("email"),
    fullName: formData.get("fullName"),
    password: formData.get("password"),
  });

  if (!result.success) {
    return {
      fieldErrors: result.error.flatten().fieldErrors,
      message: "Review the highlighted fields and try again.",
      status: "validation_error",
    };
  }

  try {
    const supabase = await createSupabaseServerClient();
    const headerStore = await headers();
    const origin = headerStore.get("origin") ?? "http://localhost:3000";
    const credentials = {
      email: result.data.email,
      password: result.data.password,
    };

    const { data, error } = await supabase.auth.signUp({
      ...credentials,
      options: {
        data: {
          full_name: result.data.fullName,
        },
        emailRedirectTo: `${origin}/auth/confirm?next=/dashboard`,
      },
    });

    if (error) {
      return {
        fieldErrors: {},
        message:
          "Unable to create your account. Try a different email or review your Supabase auth settings.",
        status: "server_error",
        submittedAt: createActionTimestamp(),
      };
    }

    if (data.session) {
      redirect("/dashboard");
    }
  } catch {
    return {
      fieldErrors: {},
      message: "Something went wrong while creating your account.",
      status: "server_error",
      submittedAt: createActionTimestamp(),
    };
  }

  return {
    fieldErrors: {},
    message:
      "Account created. If email confirmation is enabled in Supabase, confirm your email and then sign in.",
    status: "success",
    submittedAt: createActionTimestamp(),
  };
}

export async function signOutAction() {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  redirect("/signin");
}
