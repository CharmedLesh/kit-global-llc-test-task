import Link from "next/link";
import { notFound } from "next/navigation";
import { getUserById } from "~/services/auth.server";
import { getPostsByUser } from "~/services/posts.server";
import { PostList } from "~/components/posts/PostList";

export default async function UserProfilePage({
  params,
}: {
  params: Promise<{ userId: string }>;
}) {
  const { userId } = await params;
  const user = await getUserById(userId);
  if (!user) notFound();

  const posts = await getPostsByUser(userId);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <Link href="/" className="text-blue-600 hover:underline text-sm">
          &larr; Back to posts
        </Link>
      </div>

      <h1 className="text-3xl font-bold text-gray-900 mb-8">{user.name}</h1>

      {posts.length > 0 ? (
        <PostList posts={posts} />
      ) : (
        <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
          <p className="text-gray-500">
            This user hasn&apos;t written any posts yet.
          </p>
        </div>
      )}
    </div>
  );
}
