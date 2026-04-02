import { notFound, redirect } from "next/navigation";
import { getPost } from "~/services/posts.server";
import { requireUser } from "~/services/auth.server";
import { EditPostClient } from "./EditPostClient";

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ postId: string }>;
}) {
  const { postId } = await params;
  const user = await requireUser();
  const post = await getPost(postId);
  if (!post) notFound();
  if (post.userId !== user.id) redirect("/");

  return <EditPostClient post={post} />;
}
