"use client";

import { useState, useTransition } from "react";
import { deletePostAction } from "~/actions/posts";
import { Modal } from "~/components/ui/Modal";

export function DeletePostButton({ postId }: { postId: string }) {
  const [showModal, setShowModal] = useState(false);
  const [isPending, startTransition] = useTransition();

  return (
    <>
      <button
        type="button"
        className="inline-flex items-center gap-1 text-xs text-gray-400 bg-gray-100 hover:bg-gray-200 px-2.5 py-1.5 rounded-md transition-colors cursor-pointer disabled:opacity-50"
        onClick={() => setShowModal(true)}
        disabled={isPending}
      >
        {isPending ? "..." : "Delete"}
        <svg
          className="w-3.5 h-3.5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
          />
        </svg>
      </button>
      <Modal
        open={showModal}
        title="Delete Post"
        message="Are you sure you want to delete this post? This action cannot be undone."
        confirmLabel="Delete"
        cancelLabel="Cancel"
        variant="danger"
        onConfirm={() => {
          setShowModal(false);
          startTransition(() => {
            deletePostAction(postId);
          });
        }}
        onCancel={() => setShowModal(false)}
      />
    </>
  );
}
