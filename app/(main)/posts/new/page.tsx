import { requireUser } from "~/services/auth.server";
import { NewPostClient } from "./NewPostClient";

export default async function NewPostPage() {
  await requireUser();
  return <NewPostClient />;
}
