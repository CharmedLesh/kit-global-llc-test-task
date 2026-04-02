"use client";

import { useEffect, useRef, useActionState } from "react";
import { addCommentAction } from "~/actions/comments";
import { useAppDispatch } from "~/store/hooks";
import { showToast } from "~/store/slices/uiSlice";
import { Textarea } from "~/components/ui/Textarea";
import { Button } from "~/components/ui/Button";

interface CommentFormProps {
  postId: string;
  parentId?: string;
  onSuccess?: () => void;
  compact?: boolean;
}

export function CommentForm({
  postId,
  parentId,
  onSuccess,
  compact,
}: CommentFormProps) {
  const boundAction = addCommentAction.bind(null, postId, parentId ?? null);
  const [state, action, pending] = useActionState(boundAction, null);
  const formRef = useRef<HTMLFormElement>(null);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (state?.ok) {
      formRef.current?.reset();
      dispatch(showToast({ message: "Comment added", type: "success" }));
      onSuccess?.();
    }
  }, [state, onSuccess, dispatch]);

  return (
    <form
      ref={formRef}
      action={action}
      className={compact ? "space-y-2" : "space-y-4"}
    >
      <Textarea
        label={compact ? "" : "Comment"}
        name="body"
        error={state?.errors?.body?.[0]}
        placeholder={compact ? "Write a reply..." : "Write a comment..."}
        className={compact ? "min-h-[60px]" : ""}
        required
      />
      <Button
        type="submit"
        disabled={pending}
        className={compact ? "text-sm px-3 py-1.5" : ""}
      >
        {pending ? "Adding..." : compact ? "Reply" : "Add Comment"}
      </Button>
    </form>
  );
}
