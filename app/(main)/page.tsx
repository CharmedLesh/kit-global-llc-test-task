import { getPosts } from "~/services/posts.server";
import type { DateRange, SortBy } from "~/services/posts.server";
import { getUserFromCookies } from "~/services/auth.server";
import { HomeClient } from "./HomeClient";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ dateRange?: string; sortBy?: string }>;
}) {
  const params = await searchParams;
  const dateRange = (params.dateRange || "all") as DateRange;
  const sortBy = (params.sortBy || "newest") as SortBy;
  const { posts, hasMore } = await getPosts(1, undefined, { dateRange, sortBy });
  const user = await getUserFromCookies();

  return (
    <HomeClient
      initialPosts={posts}
      initialHasMore={hasMore}
      userId={user?.id ?? null}
    />
  );
}
