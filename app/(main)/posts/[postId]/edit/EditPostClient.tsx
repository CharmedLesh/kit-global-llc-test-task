"use client";

import Link from "next/link";
import { useActionState } from "react";
import { updatePostAction } from "~/actions/posts";
import { PostForm } from "~/components/posts/PostForm";
import type { Post } from "~/types";

export function EditPostClient({ post }: { post: Post }) {
  const boundAction = updatePostAction.bind(null, post.id);
  const [state, action, pending] = useActionState(boundAction, null);

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <Link
          href={`/posts/${post.id}`}
          className="text-blue-600 hover:underline text-sm"
        >
          &larr; Back to post
        </Link>
      </div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Edit Post</h1>
      <PostForm
        action={action}
        pending={pending}
        defaultValues={{ title: post.title, body: post.body }}
        serverErrors={state?.errors ?? undefined}
      />
    </div>
  );
}
