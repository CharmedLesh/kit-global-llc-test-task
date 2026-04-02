import { cookies } from "next/headers";
import { ClientShell } from "./ClientShell";
import { verifySessionToken } from "~/services/auth.server";

export default async function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const token = cookieStore.get("session")?.value;
  const user = token ? verifySessionToken(token) : null;

  return <ClientShell user={user}>{children}</ClientShell>;
}
