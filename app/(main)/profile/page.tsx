import Link from "next/link";
import { requireUser } from "~/services/auth.server";
import { getPostsByUser } from "~/services/posts.server";
import { PostList } from "~/components/posts/PostList";
import { ProfileSidebar } from "~/components/profile/ProfileSidebar";

export default async function ProfilePage() {
  const user = await requireUser();
  const posts = await getPostsByUser(user.id);

  return (
    <div className="flex flex-col md:flex-row gap-8">
      <ProfileSidebar active="profile" />
      <div className="flex-1">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{user.name}</h1>
        <p className="text-gray-500 mb-8">{user.email}</p>

        <h2 className="text-xl font-semibold text-gray-900 mb-6">My Posts</h2>
        {posts.length > 0 ? (
          <PostList posts={posts} />
        ) : (
          <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
            <p className="text-gray-500 mb-4">
              You haven&apos;t written any posts yet.
            </p>
            <Link
              href="/posts/new"
              className="inline-block bg-blue-600 text-white px-5 py-2.5 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Create your first post
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
