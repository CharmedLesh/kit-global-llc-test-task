"use client";

import { useEffect } from "react";
import { useAppSelector, useAppDispatch } from "~/store/hooks";
import { clearToast } from "~/store/slices/uiSlice";

export function Toast() {
  const toast = useAppSelector((state) => state.ui.toast);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => dispatch(clearToast()), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast, dispatch]);

  if (!toast) return null;

  const bgColor =
    toast.type === "success"
      ? "bg-green-500"
      : "bg-red-500";

  return (
    <div
      className={`fixed top-4 right-4 z-50 ${bgColor} text-white px-6 py-3 rounded-lg shadow-lg transition-opacity`}
      role="alert"
    >
      {toast.message}
    </div>
  );
}
