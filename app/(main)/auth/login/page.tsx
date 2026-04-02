import { checkNotLoggedIn } from "~/actions/auth";
import { LoginClient } from "./LoginClient";

export default async function LoginPage() {
  await checkNotLoggedIn();
  return <LoginClient />;
}
