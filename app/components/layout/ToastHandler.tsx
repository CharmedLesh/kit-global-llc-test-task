"use client";

import { useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useAppDispatch } from "~/store/hooks";
import { showToast } from "~/store/slices/uiSlice";

const toastMessages: Record<string, { message: string; type: "success" | "error" }> = {
  "post-created": { message: "Post created successfully", type: "success" },
  "post-updated": { message: "Post updated successfully", type: "success" },
  "post-deleted": { message: "Post deleted successfully", type: "success" },
  "profile-updated": { message: "Profile updated successfully", type: "success" },
};

export function ToastHandler() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const dispatch = useAppDispatch();

  useEffect(() => {
    const toastKey = searchParams.get("toast");
    if (!toastKey) return;

    const toast = toastMessages[toastKey];
    if (toast) {
      dispatch(showToast(toast));
    }

    // Remove toast param from URL without navigation
    const params = new URLSearchParams(searchParams.toString());
    params.delete("toast");
    const newPath = params.toString()
      ? `${window.location.pathname}?${params.toString()}`
      : window.location.pathname;
    router.replace(newPath, { scroll: false });
  }, [searchParams, dispatch, router]);

  return null;
}
