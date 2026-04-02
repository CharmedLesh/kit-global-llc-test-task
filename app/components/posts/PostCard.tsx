import Link from "next/link";
import type { Post } from "~/types";

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="flex flex-col bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow h-full">
      <div className="text-xs text-gray-400 mb-2">
        By{" "}
        <Link
          href={`/users/${post.userId}`}
          className="text-gray-600 hover:text-blue-600 hover:underline"
        >
          {post.authorName}
        </Link>{" "}
        &middot; {new Date(post.createdAt).toLocaleDateString()}
      </div>
      <h2 className="text-lg font-semibold text-gray-900 line-clamp-2 mb-2">
        {post.title}
      </h2>
      <p className="text-gray-600 text-sm line-clamp-3 mb-4 flex-1">{post.body}</p>
      <Link
        href={`/posts/${post.id}`}
        className="text-blue-600 text-sm font-medium hover:underline"
      >
        Read more &rarr;
      </Link>
    </article>
  );
}
