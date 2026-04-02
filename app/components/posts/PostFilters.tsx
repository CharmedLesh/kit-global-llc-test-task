"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "~/store/hooks";
import {
  setSearchFilter,
  setMyPostsOnly,
  resetFilters,
} from "~/store/slices/postsSlice";
import { Button } from "~/components/ui/Button";

const dateRangeOptions = [
  { value: "all", label: "All time" },
  { value: "24h", label: "Last 24 hours" },
  { value: "month", label: "Last month" },
  { value: "year", label: "This year" },
];

const sortByOptions = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "most-commented", label: "Most commented" },
];

function FilterSelect({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none w-full px-3 pr-10 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm cursor-pointer"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <svg
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M19 9l-7 7-7-7"
        />
      </svg>
    </div>
  );
}

export function PostFilters({ isLoggedIn }: { isLoggedIn: boolean }) {
  const dispatch = useAppDispatch();
  const filters = useAppSelector((state) => state.posts.filters);
  const [searchInput, setSearchInput] = useState(filters.search);
  const searchParams = useSearchParams();
  const router = useRouter();

  const dateRange = searchParams.get("dateRange") || "all";
  const sortBy = searchParams.get("sortBy") || "newest";

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(setSearchFilter(searchInput));
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput, dispatch]);

  function updateSearchParams(key: string, value: string, defaultVal: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value === defaultVal) {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    router.push(`/?${params.toString()}`);
  }

  const hasActiveFilters =
    filters.search ||
    filters.myPostsOnly ||
    dateRange !== "all" ||
    sortBy !== "newest";

  return (
    <div className="flex flex-col gap-4 mb-8">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Search posts..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <FilterSelect
          value={dateRange}
          onChange={(v) => updateSearchParams("dateRange", v, "all")}
          options={dateRangeOptions}
        />
        <FilterSelect
          value={sortBy}
          onChange={(v) => updateSearchParams("sortBy", v, "newest")}
          options={sortByOptions}
        />
      </div>

      <div className="flex items-center gap-4">
        {isLoggedIn && (
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={filters.myPostsOnly}
              onChange={(e) => dispatch(setMyPostsOnly(e.target.checked))}
              className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">My Posts</span>
          </label>
        )}
        {hasActiveFilters && (
          <Button
            variant="secondary"
            onClick={() => {
              dispatch(resetFilters());
              setSearchInput("");
              router.push("/");
            }}
          >
            Reset
          </Button>
        )}
      </div>
    </div>
  );
}
