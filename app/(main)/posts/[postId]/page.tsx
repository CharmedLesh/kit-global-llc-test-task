import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost } from "~/services/posts.server";
import { getComments } from "~/services/comments.server";
import { getUserFromCookies } from "~/services/auth.server";
import { CommentList } from "~/components/comments/CommentList";
import { CommentForm } from "~/components/comments/CommentForm";
import { DeletePostButton } from "~/components/posts/DeletePostButton";

export default async function PostDetailPage({
  params,
}: {
  params: Promise<{ postId: string }>;
}) {
  const { postId } = await params;
  const post = await getPost(postId);
  if (!post) notFound();

  const comments = await getComments(postId);
  const user = await getUserFromCookies();
  const isOwner = user && user.id === post.userId;

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6">
        <Link href="/" className="text-blue-600 hover:underline text-sm">
          &larr; Back to posts
        </Link>
      </div>

      <article className="relative bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-8">
        {isOwner && (
          <div className="absolute top-4 right-4 flex gap-2">
            <Link
              href={`/posts/${post.id}/edit`}
              className="inline-flex items-center gap-1 text-xs text-gray-400 bg-gray-100 hover:bg-gray-200 px-2.5 py-1.5 rounded-md transition-colors"
            >
              Edit
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
            </Link>
            <DeletePostButton postId={post.id} />
          </div>
        )}

        <div className="text-sm text-gray-400 mb-2">
          By{" "}
          <Link
            href={`/users/${post.userId}`}
            className="text-gray-600 hover:text-blue-600 hover:underline"
          >
            {post.authorName}
          </Link>{" "}
          &middot; {new Date(post.createdAt).toLocaleDateString()}
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">{post.title}</h1>
        <p className="text-gray-700 leading-relaxed whitespace-pre-line">
          {post.body}
        </p>
      </article>

      <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          Comments ({comments.length})
        </h2>
        <CommentList comments={comments} isLoggedIn={!!user} postId={post.id} />

        {user ? (
          <div className="mt-8 pt-6 border-t border-gray-200">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              Add a Comment
            </h3>
            <CommentForm postId={post.id} />
          </div>
        ) : (
          <div className="mt-8 pt-6 border-t border-gray-200 text-center text-gray-500">
            <Link href="/auth/login" className="text-blue-600 hover:underline">
              Log in
            </Link>{" "}
            to leave a comment.
          </div>
        )}
      </section>
    </div>
  );
}
