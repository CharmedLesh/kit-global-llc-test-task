"use server";

import { redirect } from "next/navigation";
import { ProfileSettingsSchema } from "~/schemas/profile.schema";
import {
  requireUser,
  updateUser,
  setSessionCookie,
} from "~/services/auth.server";

interface ActionState {
  errors: Record<string, string[]> | null;
  error: string | null;
  ok: boolean;
}

export async function updateProfileAction(
  _prev: ActionState | null,
  formData: FormData
): Promise<ActionState> {
  const sessionUser = await requireUser();
  const raw = {
    name: formData.get("name"),
    email: formData.get("email"),
  };

  const result = ProfileSettingsSchema.safeParse(raw);
  if (!result.success) {
    const flat = result.error.flatten();
    return {
      errors: flat.fieldErrors as Record<string, string[]>,
      error: null,
      ok: false,
    };
  }

  try {
    const updated = await updateUser(sessionUser.id, result.data);
    await setSessionCookie(updated);
  } catch (e) {
    return {
      errors: null,
      error: e instanceof Error ? e.message : "Update failed",
      ok: false,
    };
  }

  redirect("/profile/settings?toast=profile-updated");
}
