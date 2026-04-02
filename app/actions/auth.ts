"use server";

import { redirect } from "next/navigation";
import { LoginSchema, SignupSchema } from "~/schemas/auth.schema";
import {
  login,
  signup,
  setSessionCookie,
  getUserFromCookies,
} from "~/services/auth.server";

interface ActionState {
  errors: Record<string, string[]> | null;
  error: string | null;
}

export async function loginAction(
  _prev: ActionState | null,
  formData: FormData
): Promise<ActionState> {
  const raw = {
    email: formData.get("email"),
    password: formData.get("password"),
  };

  const result = LoginSchema.safeParse(raw);
  if (!result.success) {
    const flat = result.error.flatten();
    return { errors: flat.fieldErrors as Record<string, string[]>, error: null };
  }

  try {
    const user = await login(result.data.email, result.data.password);
    await setSessionCookie(user);
  } catch (e) {
    return {
      errors: null,
      error: e instanceof Error ? e.message : "Login failed",
    };
  }

  redirect("/");
}

export async function signupAction(
  _prev: ActionState | null,
  formData: FormData
): Promise<ActionState> {
  const raw = {
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  };

  const result = SignupSchema.safeParse(raw);
  if (!result.success) {
    const flat = result.error.flatten();
    return { errors: flat.fieldErrors as Record<string, string[]>, error: null };
  }

  try {
    const user = await signup(
      result.data.name,
      result.data.email,
      result.data.password
    );
    await setSessionCookie(user);
  } catch (e) {
    return {
      errors: null,
      error: e instanceof Error ? e.message : "Signup failed",
    };
  }

  redirect("/");
}

export async function checkNotLoggedIn() {
  const user = await getUserFromCookies();
  if (user) redirect("/");
}
