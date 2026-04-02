"use client";

import { useActionState } from "react";
import { updateProfileAction } from "~/actions/profile";
import { ProfileSidebar } from "~/components/profile/ProfileSidebar";
import { Input } from "~/components/ui/Input";
import { Button } from "~/components/ui/Button";

interface SettingsClientProps {
  user: { id: string; name: string; email: string };
}

export function SettingsClient({ user }: SettingsClientProps) {
  const [state, action, pending] = useActionState(updateProfileAction, null);

  return (
    <div className="flex flex-col md:flex-row gap-8">
      <ProfileSidebar active="settings" />
      <div className="flex-1 max-w-xl">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Settings</h1>

        {state?.error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
            {state.error}
          </div>
        )}

        <form action={action} className="space-y-6">
          <Input
            label="Name"
            name="name"
            defaultValue={user.name}
            error={state?.errors?.name?.[0]}
            required
          />
          <Input
            label="Email"
            name="email"
            type="email"
            defaultValue={user.email}
            error={state?.errors?.email?.[0]}
            required
          />
          <Button type="submit" disabled={pending}>
            {pending ? "Saving..." : "Save Changes"}
          </Button>
        </form>
      </div>
    </div>
  );
}
