
"use client";

import { useEffect, useState } from "react";

type ToastData = {
  message: string;
  success: boolean;
};

export default function GalleryToast() {
  const [toast, setToast] = useState<ToastData | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function handleToast(event: Event) {
      const customEvent = event as CustomEvent<ToastData>;
      setToast(customEvent.detail);
      setVisible(true);
    }

    window.addEventListener("gallery-toast", handleToast);

    return () => {
      window.removeEventListener("gallery-toast", handleToast);
    };
  }, []);

  useEffect(() => {
    if (!toast) return;

    const hideTimer = window.setTimeout(() => {
      setVisible(false);
    }, 3200);

    const removeTimer = window.setTimeout(() => {
      setToast(null);
    }, 3500);

    return () => {
      window.clearTimeout(hideTimer);
      window.clearTimeout(removeTimer);
    };
  }, [toast]);

  if (!toast) return null;

  const accent = toast.success ? "#69f0ae" : "#ff6b7a";

  return (
    <div
      role={toast.success ? "status" : "alert"}
      aria-live="polite"
      style={{
        position: "fixed",
        top: 24,
        right: 24,
        zIndex: 3000,
        minWidth: 280,
        maxWidth: 380,
        padding: "16px 19px",
        borderRadius: 13,
        display: "flex",
        alignItems: "center",
        gap: 13,
        background: "rgba(13,21,33,.96)",
        border: `1px solid ${accent}40`,
        boxShadow: "0 15px 50px rgba(0,0,0,.35)",
        backdropFilter: "blur(16px)",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(-12px)",
        transition: "all .3s ease",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          width: 34,
          height: 34,
          flexShrink: 0,
          display: "grid",
          placeItems: "center",
          borderRadius: 10,
          background: `${accent}18`,
          color: accent,
          fontSize: 17,
          fontWeight: 800,
        }}
      >
        {toast.success ? "✓" : "!"}
      </div>

      <div>
        <div
          style={{
            color: "#edf5ff",
            fontSize: 12,
            fontWeight: 800,
            marginBottom: 4,
          }}
        >
          {toast.success ? "BERHASIL" : "GAGAL"}
        </div>

        <div
          style={{
            color: "#aab8ca",
            fontSize: 11,
            lineHeight: 1.5,
          }}
        >
          {toast.message}
        </div>
      </div>
    </div>
  );
}
