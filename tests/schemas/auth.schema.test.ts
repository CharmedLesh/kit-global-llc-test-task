import { describe, it, expect } from "vitest";
import { SignupSchema, LoginSchema } from "~/schemas/auth.schema";

describe("SignupSchema", () => {
  it("accepts valid signup data", () => {
    const result = SignupSchema.safeParse({
      name: "John Doe",
      email: "john@example.com",
      password: "secret123",
    });
    expect(result.success).toBe(true);
  });

  it("rejects name shorter than 2 characters", () => {
    const result = SignupSchema.safeParse({
      name: "J",
      email: "john@example.com",
      password: "secret123",
    });
    expect(result.success).toBe(false);
  });

  it("rejects invalid email", () => {
    const result = SignupSchema.safeParse({
      name: "John Doe",
      email: "not-email",
      password: "secret123",
    });
    expect(result.success).toBe(false);
  });

  it("rejects password shorter than 6 characters", () => {
    const result = SignupSchema.safeParse({
      name: "John Doe",
      email: "john@example.com",
      password: "12345",
    });
    expect(result.success).toBe(false);
  });
});

describe("LoginSchema", () => {
  it("accepts valid login data", () => {
    const result = LoginSchema.safeParse({
      email: "john@example.com",
      password: "secret123",
    });
    expect(result.success).toBe(true);
  });

  it("rejects invalid email", () => {
    const result = LoginSchema.safeParse({
      email: "not-email",
      password: "secret123",
    });
    expect(result.success).toBe(false);
  });

  it("rejects empty password", () => {
    const result = LoginSchema.safeParse({
      email: "john@example.com",
      password: "",
    });
    expect(result.success).toBe(false);
  });
});
