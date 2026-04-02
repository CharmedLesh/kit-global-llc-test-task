"use client";

import Link from "next/link";
import { useActionState } from "react";
import { signupAction } from "~/actions/auth";
import { Input } from "~/components/ui/Input";
import { Button } from "~/components/ui/Button";

export function SignupClient() {
  const [state, action, pending] = useActionState(signupAction, null);

  return (
    <div className="max-w-md mx-auto mt-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Sign Up</h1>

      {state?.error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
          {state.error}
        </div>
      )}

      <form action={action} className="space-y-6">
        <Input
          label="Name"
          name="name"
          error={state?.errors?.name?.[0]}
          placeholder="Your name"
          required
        />
        <Input
          label="Email"
          name="email"
          type="email"
          error={state?.errors?.email?.[0]}
          placeholder="you@example.com"
          required
        />
        <Input
          label="Password"
          name="password"
          type="password"
          error={state?.errors?.password?.[0]}
          placeholder="At least 6 characters"
          required
        />
        <Button type="submit" disabled={pending} className="w-full">
          {pending ? "Signing up..." : "Sign Up"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-gray-600">
        Already have an account?{" "}
        <Link
          href="/auth/login"
          className="text-blue-600 hover:underline font-medium"
        >
          Log In
        </Link>
      </p>
    </div>
  );
}
