
"use client";

import { useEffect, useState } from "react";

type ToastData = {
  message: string;
  success: boolean;
};

export default function MenuToast() {
  const [toast, setToast] = useState<ToastData | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function handleToast(event: Event) {
      const customEvent = event as CustomEvent<ToastData>;

      setToast(customEvent.detail);
      setVisible(true);
    }

    window.addEventListener("menu-toast", handleToast);

    return () => {
      window.removeEventListener("menu-toast", handleToast);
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
      aria-live={toast.success ? "polite" : "assertive"}
      style={{
        position: "fixed",
        top: 24,
        right: 24,
        zIndex: 2000,
        width: "calc(100% - 48px)",
        maxWidth: 370,
        padding: "16px 18px",
        borderRadius: 14,
        display: "flex",
        alignItems: "center",
        gap: 13,
        background: "rgba(13, 21, 33, 0.96)",
        border: `1px solid ${accent}45`,
        boxShadow: `0 12px 40px rgba(0,0,0,.4), 0 0 22px ${accent}12`,
        backdropFilter: "blur(16px)",
        opacity: visible ? 1 : 0,
        transform: visible
          ? "translateX(0) scale(1)"
          : "translateX(24px) scale(.97)",
        transition: "opacity .25s ease, transform .25s ease",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          width: 36,
          height: 36,
          flexShrink: 0,
          borderRadius: 11,
          display: "grid",
          placeItems: "center",
          background: `${accent}15`,
          color: accent,
          fontSize: 19,
          fontWeight: 800,
        }}
      >
        {toast.success ? "✓" : "!"}
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            color: accent,
            fontSize: 12,
            fontWeight: 800,
            letterSpacing: ".6px",
            marginBottom: 3,
          }}
        >
          {toast.success ? "BERHASIL" : "TERJADI KESALAHAN"}
        </div>

        <div
          style={{
            color: "#dce5f2",
            fontSize: 13,
            lineHeight: 1.5,
            overflowWrap: "anywhere",
          }}
        >
          {toast.message}
        </div>
      </div>
    </div>
  );
}
