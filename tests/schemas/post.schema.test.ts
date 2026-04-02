import { describe, it, expect } from "vitest";
import { PostFormSchema } from "~/schemas/post.schema";

describe("PostFormSchema", () => {
  it("accepts valid data", () => {
    const result = PostFormSchema.safeParse({
      title: "Test Title",
      body: "This is a valid body with enough characters",
    });
    expect(result.success).toBe(true);
  });

  it("rejects title shorter than 3 characters", () => {
    const result = PostFormSchema.safeParse({
      title: "Hi",
      body: "This is a valid body with enough characters",
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      const flat = result.error.flatten();
      expect(flat.fieldErrors.title).toBeDefined();
    }
  });

  it("rejects body shorter than 10 characters", () => {
    const result = PostFormSchema.safeParse({
      title: "Valid Title",
      body: "Short",
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      const flat = result.error.flatten();
      expect(flat.fieldErrors.body).toBeDefined();
    }
  });

  it("rejects missing fields", () => {
    const result = PostFormSchema.safeParse({});
    expect(result.success).toBe(false);
  });
});
