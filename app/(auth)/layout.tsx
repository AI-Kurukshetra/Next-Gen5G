import type { ReactNode } from "react";
import { redirectAuthenticatedUser } from "@/lib/supabase/auth";

type AuthLayoutProps = {
  children: ReactNode;
};

export default async function AuthLayout({ children }: AuthLayoutProps) {
  await redirectAuthenticatedUser();

  return children;
}
