"use client";

import { useActionState } from "react";
import { createPostAction } from "~/actions/posts";
import { PostForm } from "~/components/posts/PostForm";

export function NewPostClient() {
  const [state, action, pending] = useActionState(createPostAction, null);

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">
        Create New Post
      </h1>
      <PostForm
        action={action}
        pending={pending}
        serverErrors={state?.errors ?? undefined}
      />
    </div>
  );
}
