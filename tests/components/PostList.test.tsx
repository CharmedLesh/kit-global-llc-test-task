import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import { PostList } from "~/components/posts/PostList";
import { renderWithProviders } from "../test-utils";

const now = new Date().toISOString();

describe("PostList", () => {
  it("renders a list of posts", () => {
    const posts = [
      { id: "1", userId: "u1", authorName: "Alice", title: "Post One", body: "Body one", commentCount: 0, createdAt: now, updatedAt: now },
      { id: "2", userId: "u2", authorName: "Bob", title: "Post Two", body: "Body two", commentCount: 0, createdAt: now, updatedAt: now },
    ];
    renderWithProviders(<PostList posts={posts} />);
    expect(screen.getByText("Post One")).toBeInTheDocument();
    expect(screen.getByText("Post Two")).toBeInTheDocument();
  });

  it("shows empty message when no posts", () => {
    renderWithProviders(<PostList posts={[]} />);
    expect(screen.getByText(/no posts found/i)).toBeInTheDocument();
  });
});
