import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import { PostCard } from "~/components/posts/PostCard";
import { renderWithProviders } from "../test-utils";

const mockPost = {
  id: "abc123",
  userId: "user1",
  authorName: "John Doe",
  title: "Test Post Title",
  body: "This is the body of the test post with enough content to display",
  commentCount: 0,
  createdAt: "2024-01-15T10:00:00Z",
  updatedAt: "2024-01-15T10:00:00Z",
};

describe("PostCard", () => {
  it("renders post title", () => {
    renderWithProviders(<PostCard post={mockPost} />);
    expect(screen.getByText("Test Post Title")).toBeInTheDocument();
  });

  it("renders post body", () => {
    renderWithProviders(<PostCard post={mockPost} />);
    expect(
      screen.getByText(
        "This is the body of the test post with enough content to display"
      )
    ).toBeInTheDocument();
  });

  it("renders author name", () => {
    renderWithProviders(<PostCard post={mockPost} />);
    expect(screen.getByText(/John Doe/)).toBeInTheDocument();
  });

  it("renders read more link", () => {
    renderWithProviders(<PostCard post={mockPost} />);
    const link = screen.getByRole("link", { name: /read more/i });
    expect(link).toHaveAttribute("href", "/posts/abc123");
  });
});
