import { NextRequest, NextResponse } from "next/server";
import { getPosts } from "~/services/posts.server";
import type { DateRange, SortBy } from "~/services/posts.server";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const page = Math.max(1, Number(searchParams.get("page")) || 1);
  const dateRange = (searchParams.get("dateRange") || "all") as DateRange;
  const sortBy = (searchParams.get("sortBy") || "newest") as SortBy;

  const { posts, hasMore } = await getPosts(page, undefined, {
    dateRange,
    sortBy,
  });

  return NextResponse.json({ posts, hasMore });
}
