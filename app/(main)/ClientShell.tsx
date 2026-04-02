"use client";

import { StoreProvider } from "~/store/provider";
import { Navbar } from "~/components/layout/Navbar";
import { Footer } from "~/components/layout/Footer";
import { Toast } from "~/components/layout/Toast";
import { ToastHandler } from "~/components/layout/ToastHandler";
import type { User } from "~/types";

export function ClientShell({
  user,
  children,
}: {
  user: User | null;
  children: React.ReactNode;
}) {
  return (
    <StoreProvider>
      <Navbar user={user} />
      <main className="flex-1 container mx-auto px-4 py-8">{children}</main>
      <Footer />
      <Toast />
      <ToastHandler />
    </StoreProvider>
  );
}
