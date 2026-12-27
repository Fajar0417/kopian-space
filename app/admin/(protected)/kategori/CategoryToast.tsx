
"use client";

import { useEffect, useState } from "react";

type ToastData = {
  message: string;
  success: boolean;
};

export default function CategoryToast() {
  const [toast, setToast] = useState<ToastData | null>(null);

  useEffect(() => {
    function handleToast(event: Event) {
      const customEvent = event as CustomEvent<ToastData>;
      setToast(customEvent.detail);
    }

    window.addEventListener("category-toast", handleToast);

    return () => {
      window.removeEventListener("category-toast", handleToast);
    };
  }, []);

  useEffect(() => {
    if (!toast) return;

    const timer = window.setTimeout(() => {
      setToast(null);
    }, 3500);

    return () => window.clearTimeout(timer);
  }, [toast]);

  if (!toast) return null;

  return (
    <div
      role="status"
      style={{
        position: "fixed",
        top: 24,
        right: 24,
        zIndex: 2000,
        maxWidth: 360,
        padding: "15px 20px",
        borderRadius: 12,
        background: "#0d1521",
        border: `1px solid ${
          toast.success
            ? "rgba(105,240,174,.35)"
            : "rgba(251,114,114,.35)"
        }`,
        color: toast.success ? "#69f0ae" : "#fb7272",
        boxShadow: "0 12px 40px rgba(0,0,0,.35)",
        fontSize: 13,
        lineHeight: 1.5,
      }}
    >
      {toast.success ? "✓ " : "✕ "}
      {toast.message}
    </div>
  );
}
