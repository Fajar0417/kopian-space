
"use client";

import { useActionState, useEffect, useState } from "react";
import { useFormStatus } from "react-dom";
import { deleteNews, type ActionState } from "./actions";

const initialState: ActionState = {
  success: false,
  message: "",
};

function DeleteButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      style={{
        background: "rgba(255,85,105,.14)",
        border: "1px solid rgba(255,85,105,.3)",
        color: "#ff7185",
        padding: "10px 16px",
        borderRadius: 8,
        fontSize: 12,
        fontWeight: 700,
        cursor: pending ? "not-allowed" : "pointer",
        opacity: pending ? 0.6 : 1,
      }}
    >
      {pending ? "Menghapus..." : "Ya, Hapus"}
    </button>
  );
}

export default function DeleteNewsDialog({
  newsId,
  newsTitle,
}: {
  newsId: string;
  newsTitle: string;
}) {
  const [open, setOpen] = useState(false);

  const [state, formAction] = useActionState(
    deleteNews,
    initialState
  );

  useEffect(() => {
    if (state.success) {
      setOpen(false);

      window.dispatchEvent(
        new CustomEvent("news-toast", {
          detail: {
            message: state.message,
            success: true,
          },
        })
      );
    } else if (state.message) {
      window.dispatchEvent(
        new CustomEvent("news-toast", {
          detail: {
            message: state.message,
            success: false,
          },
        })
      );
    }
  }, [state]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        style={{
          background: "rgba(255,85,105,.1)",
          border: "1px solid rgba(255,85,105,.2)",
          color: "#ff7185",
          padding: "8px 12px",
          borderRadius: 7,
          fontSize: 11,
          fontWeight: 700,
          cursor: "pointer",
        }}
      >
        Hapus
      </button>

      {open && (
        <div
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setOpen(false);
            }
          }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1000,
            background: "rgba(2,8,20,.78)",
            backdropFilter: "blur(8px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 20,
          }}
        >
          <div
            className="admin-panel"
            style={{
              width: "100%",
              maxWidth: 420,
              padding: 25,
            }}
          >
            <span className="admin-eyebrow">
              CONFIRMATION
            </span>

            <h3 style={{
              color: "#edf5ff",
              marginTop: 10,
            }}>
              Hapus Berita?
            </h3>

            <p style={{
              color: "#8291a8",
              fontSize: 12,
              lineHeight: 1.7,
              marginTop: 12,
            }}>
              Apakah Anda yakin ingin menghapus berita{" "}
              <strong style={{ color: "#edf5ff" }}>
                {newsTitle}
              </strong>
              ? Berita dan gambar terkait akan dihapus secara permanen.
            </p>

            <form action={formAction}>
              <input
                type="hidden"
                name="id"
                value={newsId}
              />

              <div style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: 10,
                marginTop: 25,
              }}>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="admin-secondary-btn"
                >
                  Batal
                </button>

                <DeleteButton />
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
