import { requireUser, getUserById } from "~/services/auth.server";
import { notFound } from "next/navigation";
import { SettingsClient } from "./SettingsClient";

export default async function ProfileSettingsPage() {
  const sessionUser = await requireUser();
  const user = await getUserById(sessionUser.id);
  if (!user) notFound();

  return <SettingsClient user={user} />;
}
