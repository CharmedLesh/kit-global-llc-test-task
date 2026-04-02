"use client";

import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { useState, useEffect, useRef, useCallback } from "react";
import { PostList } from "~/components/posts/PostList";
import { PostFilters } from "~/components/posts/PostFilters";
import { Spinner } from "~/components/ui/Spinner";
import { useAppSelector, useAppDispatch } from "~/store/hooks";
import { setMyPostsOnly } from "~/store/slices/postsSlice";
import type { Post } from "~/types";

interface HomeClientProps {
  initialPosts: Post[];
  initialHasMore: boolean;
  userId: string | null;
}

export function HomeClient({
  initialPosts,
  initialHasMore,
  userId,
}: HomeClientProps) {
  const searchParams = useSearchParams();
  const dispatch = useAppDispatch();
  const filters = useAppSelector((state) => state.posts.filters);

  useEffect(() => {
    dispatch(setMyPostsOnly(false));
  }, [dispatch]);

  const [allPosts, setAllPosts] = useState<Post[]>(initialPosts);
  const [hasMore, setHasMore] = useState(initialHasMore);
  const [loading, setLoading] = useState(false);
  const pageRef = useRef(1);
  const loadingRef = useRef(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setAllPosts(initialPosts);
    setHasMore(initialHasMore);
    pageRef.current = 1;
    loadingRef.current = false;
    setLoading(false);
  }, [initialPosts, initialHasMore]);

  const loadMore = useCallback(() => {
    if (loadingRef.current || !hasMore) return;
    loadingRef.current = true;
    setLoading(true);
    pageRef.current += 1;

    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(pageRef.current));

    fetch(`/api/posts?${params.toString()}`)
      .then((res) => res.json())
      .then((data: { posts: Post[]; hasMore: boolean }) => {
        if (Array.isArray(data.posts)) {
          setAllPosts((prev) => [...prev, ...data.posts]);
          setHasMore(data.hasMore);
        }
        loadingRef.current = false;
        setLoading(false);
      })
      .catch(() => {
        loadingRef.current = false;
        setLoading(false);
      });
  }, [hasMore, searchParams]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) loadMore();
      },
      { rootMargin: "0px 0px 200px 0px" }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [loadMore]);

  const filteredPosts = applyFilters(allPosts, filters, userId);

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <h1 className="text-3xl font-bold text-gray-900">Blog Posts</h1>
        {userId && (
          <Link
            href="/posts/new"
            className="bg-blue-600 text-white px-5 py-2.5 rounded-lg hover:bg-blue-700 transition-colors font-medium text-center"
          >
            Create Post
          </Link>
        )}
      </div>
      <PostFilters isLoggedIn={!!userId} />
      <PostList posts={filteredPosts} />

      {hasMore && <div ref={sentinelRef} className="h-1" />}

      {loading && (
        <div className="flex justify-center py-8">
          <Spinner />
        </div>
      )}

      {!hasMore && allPosts.length > 0 && (
        <p className="text-center text-sm text-gray-400 py-8">
          You&apos;ve reached the end
        </p>
      )}
    </div>
  );
}

function applyFilters(
  posts: Post[],
  filters: { search: string; myPostsOnly: boolean },
  userId: string | null
): Post[] {
  let result = posts;

  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.body.toLowerCase().includes(q)
    );
  }

  if (filters.myPostsOnly && userId) {
    result = result.filter((p) => p.userId === userId);
  }

  return result;
}
