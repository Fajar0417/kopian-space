
"use client";

import { useEffect, useState } from "react";

type ToastData = {
  message: string;
  success: boolean;
};

export default function NewsToast() {
  const [toast, setToast] = useState<ToastData | null>(null);

  useEffect(() => {
    function handleToast(event: Event) {
      const customEvent = event as CustomEvent<ToastData>;

      setToast(customEvent.detail);

      setTimeout(() => {
        setToast(null);
      }, 3500);
    }

    window.addEventListener("news-toast", handleToast);

    return () => {
      window.removeEventListener("news-toast", handleToast);
    };
  }, []);

  if (!toast) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 25,
        right: 25,
        zIndex: 2000,
        minWidth: 260,
        maxWidth: 380,
        padding: "15px 20px",
        borderRadius: 12,
        background: toast.success
          ? "rgba(15,45,39,.96)"
          : "rgba(55,25,35,.96)",
        border: toast.success
          ? "1px solid rgba(105,240,174,.35)"
          : "1px solid rgba(255,113,133,.35)",
        color: toast.success ? "#69f0ae" : "#ff7185",
        boxShadow: "0 15px 45px rgba(0,0,0,.3)",
        fontSize: 12,
        fontWeight: 700,
        animation: "newsToastIn .3s ease",
      }}
    >
      {toast.success ? "✓ " : "⚠ "}
      {toast.message}

      <style jsx>{`
        @keyframes newsToastIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
