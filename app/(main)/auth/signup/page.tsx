import { checkNotLoggedIn } from "~/actions/auth";
import { SignupClient } from "./SignupClient";

export default async function SignupPage() {
  await checkNotLoggedIn();
  return <SignupClient />;
}
