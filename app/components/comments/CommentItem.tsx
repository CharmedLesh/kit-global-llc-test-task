"use client";

import { useState } from "react";
import Link from "next/link";
import type { Comment } from "~/types";
import { CommentForm } from "./CommentForm";

const MAX_DEPTH = 6;

interface CommentItemProps {
  comment: Comment;
  repliesByParent: Map<string, Comment[]>;
  isLoggedIn: boolean;
  postId: string;
  depth: number;
  expanded?: boolean;
}

function countAllReplies(
  commentId: string,
  repliesByParent: Map<string, Comment[]>
): number {
  const direct = repliesByParent.get(commentId) ?? [];
  let count = direct.length;
  for (const reply of direct) {
    count += countAllReplies(reply.id, repliesByParent);
  }
  return count;
}

export function CommentItem({
  comment,
  repliesByParent,
  isLoggedIn,
  postId,
  depth,
  expanded = false,
}: CommentItemProps) {
  const [showReply, setShowReply] = useState(false);
  const [showReplies, setShowReplies] = useState(false);
  const replies = repliesByParent.get(comment.id) ?? [];
  const totalReplies =
    replies.length > 0 ? countAllReplies(comment.id, repliesByParent) : 0;

  const repliesVisible = expanded || showReplies;

  return (
    <div className="border-b border-gray-100 pb-4 last:border-0">
      <div className="flex items-center gap-2 mb-1">
        {comment.userId ? (
          <Link
            href={`/users/${comment.userId}`}
            className="font-medium text-gray-900 text-sm hover:text-blue-600 hover:underline"
          >
            {comment.name}
          </Link>
        ) : (
          <h4 className="font-medium text-gray-900 text-sm">{comment.name}</h4>
        )}
        <span className="text-xs text-gray-400">
          {new Date(comment.createdAt).toLocaleDateString()}
        </span>
      </div>
      <p className="text-gray-600 text-sm">{comment.body}</p>

      <div className="flex items-center gap-3 mt-1">
        {isLoggedIn && (
          <button
            type="button"
            className="text-xs text-blue-600 hover:underline cursor-pointer"
            onClick={() => setShowReply(!showReply)}
          >
            {showReply ? "Cancel" : "Reply"}
          </button>
        )}

        {totalReplies > 0 && !expanded && (
          <button
            type="button"
            className="text-xs text-gray-500 hover:text-gray-700 cursor-pointer"
            onClick={() => setShowReplies(!showReplies)}
          >
            {showReplies
              ? "Hide replies"
              : `View ${totalReplies} ${totalReplies === 1 ? "reply" : "replies"}`}
          </button>
        )}
      </div>

      {showReply && (
        <div className="mt-3">
          <CommentForm
            postId={postId}
            parentId={comment.id}
            onSuccess={() => setShowReply(false)}
            compact
          />
        </div>
      )}

      {repliesVisible && replies.length > 0 && (
        <div
          className={`mt-3 space-y-3 ${
            depth < MAX_DEPTH
              ? "ml-6 border-l-2 border-gray-100 pl-4"
              : ""
          }`}
        >
          {replies.map((reply) => (
            <CommentItem
              key={reply.id}
              comment={reply}
              repliesByParent={repliesByParent}
              isLoggedIn={isLoggedIn}
              postId={postId}
              depth={depth + 1}
              expanded={repliesVisible}
            />
          ))}
        </div>
      )}
    </div>
  );
}
