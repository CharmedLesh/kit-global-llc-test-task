"use client";

import Link from "next/link";
import { useActionState } from "react";
import { loginAction } from "~/actions/auth";
import { Input } from "~/components/ui/Input";
import { Button } from "~/components/ui/Button";

export function LoginClient() {
  const [state, action, pending] = useActionState(loginAction, null);

  return (
    <div className="max-w-md mx-auto mt-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Log In</h1>

      {state?.error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
          {state.error}
        </div>
      )}

      <form action={action} className="space-y-6">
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
          placeholder="Your password"
          required
        />
        <Button type="submit" disabled={pending} className="w-full">
          {pending ? "Logging in..." : "Log In"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-gray-600">
        Don&apos;t have an account?{" "}
        <Link
          href="/auth/signup"
          className="text-blue-600 hover:underline font-medium"
        >
          Sign Up
        </Link>
      </p>
    </div>
  );
}
