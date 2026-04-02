import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CommentList } from "~/components/comments/CommentList";
import { renderWithProviders } from "../test-utils";

const mockComments = [
  {
    id: "c1",
    postId: "p1",
    parentId: null,
    userId: "u1",
    name: "Comment Author",
    email: "author@example.com",
    body: "This is a comment",
    createdAt: "2024-01-15T10:00:00Z",
  },
  {
    id: "c2",
    postId: "p1",
    parentId: null,
    userId: "u2",
    name: "Second Author",
    email: "second@example.com",
    body: "Another comment",
    createdAt: "2024-01-15T11:00:00Z",
  },
];

describe("CommentList", () => {
  it("renders top-level comments", () => {
    renderWithProviders(
      <CommentList comments={mockComments} isLoggedIn={false} postId="p1" />
    );
    expect(screen.getByText("Comment Author")).toBeInTheDocument();
    expect(screen.getByText("Second Author")).toBeInTheDocument();
  });

  it("shows empty message when no comments", () => {
    renderWithProviders(
      <CommentList comments={[]} isLoggedIn={false} postId="p1" />
    );
    expect(screen.getByText(/no comments yet/i)).toBeInTheDocument();
  });

  it("shows reply buttons when logged in", () => {
    renderWithProviders(
      <CommentList comments={mockComments} isLoggedIn={true} postId="p1" />
    );
    expect(screen.getAllByText("Reply")).toHaveLength(2);
  });

  it("does not show reply buttons when logged out", () => {
    renderWithProviders(
      <CommentList comments={mockComments} isLoggedIn={false} postId="p1" />
    );
    expect(screen.queryByText("Reply")).not.toBeInTheDocument();
  });

  it("hides replies by default and shows view count", () => {
    const withReply = [
      ...mockComments,
      {
        id: "c3",
        postId: "p1",
        parentId: "c1",
        userId: "u3",
        name: "Replier",
        email: "reply@example.com",
        body: "This is a reply",
        createdAt: "2024-01-15T12:00:00Z",
      },
    ];
    renderWithProviders(
      <CommentList comments={withReply} isLoggedIn={false} postId="p1" />
    );
    expect(screen.getByText("View 1 reply")).toBeInTheDocument();
    expect(screen.queryByText("Replier")).not.toBeInTheDocument();
  });

  it("reveals replies when clicking view replies", async () => {
    const withReply = [
      ...mockComments,
      {
        id: "c3",
        postId: "p1",
        parentId: "c1",
        userId: "u3",
        name: "Replier",
        email: "reply@example.com",
        body: "This is a reply",
        createdAt: "2024-01-15T12:00:00Z",
      },
    ];
    renderWithProviders(
      <CommentList comments={withReply} isLoggedIn={false} postId="p1" />
    );
    await userEvent.click(screen.getByText("View 1 reply"));
    expect(screen.getByText("Replier")).toBeInTheDocument();
    expect(screen.getByText("This is a reply")).toBeInTheDocument();
    expect(screen.getByText("Hide replies")).toBeInTheDocument();
  });

  it("counts nested replies in the total", () => {
    const nested = [
      ...mockComments,
      {
        id: "c3",
        postId: "p1",
        parentId: "c1",
        userId: "u3",
        name: "First Replier",
        email: "r1@example.com",
        body: "Reply to comment",
        createdAt: "2024-01-15T12:00:00Z",
      },
      {
        id: "c4",
        postId: "p1",
        parentId: "c3",
        userId: "u4",
        name: "Second Replier",
        email: "r2@example.com",
        body: "Reply to the reply",
        createdAt: "2024-01-15T13:00:00Z",
      },
    ];
    renderWithProviders(
      <CommentList comments={nested} isLoggedIn={false} postId="p1" />
    );
    expect(screen.getByText("View 2 replies")).toBeInTheDocument();
  });
});
