"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { requireUser } from "~/services/auth.server";
import { addComment } from "~/services/comments.server";

interface CommentActionState {
  ok: boolean;
  errors: { body?: string[] } | null;
}

export async function addCommentAction(
  postId: string,
  parentId: string | null,
  _prev: CommentActionState | null,
  formData: FormData
): Promise<CommentActionState> {
  const user = await requireUser();

  const body = z.string().min(3).max(2000).safeParse(formData.get("body"));
  if (!body.success) {
    return {
      ok: false,
      errors: { body: ["Comment must be between 3 and 2000 characters"] },
    };
  }

  await addComment({
    postId,
    parentId,
    userId: user.id,
    name: user.name,
    email: user.email,
    body: body.data,
  });

  revalidatePath(`/posts/${postId}`);
  return { ok: true, errors: null };
}
