"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { PostFormSchema } from "~/schemas/post.schema";
import {
  createPost,
  updatePost,
  deletePost,
  getPost,
} from "~/services/posts.server";
import { requireUser } from "~/services/auth.server";

interface ActionState {
  errors: Record<string, string[]> | null;
}

export async function createPostAction(
  _prev: ActionState | null,
  formData: FormData
): Promise<ActionState> {
  const user = await requireUser();
  const raw = {
    title: formData.get("title"),
    body: formData.get("body"),
  };

  const result = PostFormSchema.safeParse(raw);
  if (!result.success) {
    const flat = result.error.flatten();
    return { errors: flat.fieldErrors as Record<string, string[]> };
  }

  const post = await createPost({
    userId: user.id,
    authorName: user.name,
    title: result.data.title,
    body: result.data.body,
  });

  redirect(`/posts/${post.id}?toast=post-created`);
}

export async function updatePostAction(
  postId: string,
  _prev: ActionState | null,
  formData: FormData
): Promise<ActionState> {
  const user = await requireUser();
  const post = await getPost(postId);
  if (!post || post.userId !== user.id) {
    redirect("/");
  }

  const raw = {
    title: formData.get("title"),
    body: formData.get("body"),
  };

  const result = PostFormSchema.safeParse(raw);
  if (!result.success) {
    const flat = result.error.flatten();
    return { errors: flat.fieldErrors as Record<string, string[]> };
  }

  await updatePost(postId, result.data);
  redirect(`/posts/${postId}?toast=post-updated`);
}

export async function deletePostAction(postId: string): Promise<void> {
  const user = await requireUser();
  const post = await getPost(postId);
  if (!post || post.userId !== user.id) {
    redirect("/");
  }

  await deletePost(postId);
  revalidatePath("/");
  redirect("/?toast=post-deleted");
}
