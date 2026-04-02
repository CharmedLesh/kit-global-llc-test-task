"use client";

import { useState } from "react";
import { PostFormSchema } from "~/schemas/post.schema";
import { Input } from "~/components/ui/Input";
import { Textarea } from "~/components/ui/Textarea";
import { Button } from "~/components/ui/Button";

interface PostFormProps {
  action: (formData: FormData) => void;
  pending: boolean;
  defaultValues?: { title: string; body: string };
  serverErrors?: Record<string, string[]>;
}

export function PostForm({
  action,
  pending,
  defaultValues,
  serverErrors,
}: PostFormProps) {
  const [errors, setErrors] = useState<Record<string, string[]>>({});

  function validate(formData: FormData) {
    const result = PostFormSchema.safeParse({
      title: formData.get("title"),
      body: formData.get("body"),
    });

    if (!result.success) {
      const flat = result.error.flatten();
      setErrors(flat.fieldErrors as Record<string, string[]>);
      return false;
    }

    setErrors({});
    return true;
  }

  const fieldErrors = serverErrors || errors;

  return (
    <form
      action={action}
      className="space-y-6"
      onSubmit={(e) => {
        const formData = new FormData(e.currentTarget);
        if (!validate(formData)) {
          e.preventDefault();
        }
      }}
    >
      <Input
        label="Title"
        name="title"
        defaultValue={defaultValues?.title}
        error={fieldErrors.title?.[0]}
        placeholder="Enter post title..."
        required
      />
      <Textarea
        label="Body"
        name="body"
        defaultValue={defaultValues?.body}
        error={fieldErrors.body?.[0]}
        placeholder="Write your post content..."
        required
      />
      <div className="flex gap-3">
        <Button type="submit" disabled={pending}>
          {pending
            ? "Saving..."
            : defaultValues
              ? "Update Post"
              : "Create Post"}
        </Button>
      </div>
    </form>
  );
}
