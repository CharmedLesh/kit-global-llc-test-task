import type { Comment } from "~/types";
import { CommentItem } from "./CommentItem";

interface CommentListProps {
  comments: Comment[];
  isLoggedIn: boolean;
  postId: string;
}

export function CommentList({ comments, isLoggedIn, postId }: CommentListProps) {
  const topLevel = comments.filter((c) => !c.parentId);
  const repliesByParent = new Map<string, Comment[]>();
  for (const c of comments) {
    if (c.parentId) {
      const arr = repliesByParent.get(c.parentId) ?? [];
      arr.push(c);
      repliesByParent.set(c.parentId, arr);
    }
  }

  if (topLevel.length === 0) {
    return <p className="text-gray-500 text-sm py-4">No comments yet.</p>;
  }

  return (
    <div className="space-y-4">
      {topLevel.map((comment) => (
        <CommentItem
          key={comment.id}
          comment={comment}
          repliesByParent={repliesByParent}
          isLoggedIn={isLoggedIn}
          postId={postId}
          depth={0}
        />
      ))}
    </div>
  );
}
