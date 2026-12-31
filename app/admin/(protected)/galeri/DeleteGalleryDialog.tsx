
"use client";

import { useActionState, useEffect, useState } from "react";
import { deleteGallery, type ActionState } from "./actions";

const initialState: ActionState = {
  success: false,
  message: "",
};

function DeleteButton({ pending }: { pending: boolean }) {
  return (
    <button
      type="submit"
      disabled={pending}
      style={{
        padding: "11px 18px",
        borderRadius: 9,
        border: "none",
        background: pending ? "#75434b" : "#ff6b7a",
        color: "#16080b",
        fontWeight: 800,
        fontSize: 12,
        cursor: pending ? "not-allowed" : "pointer",
      }}
    >
      {pending ? "Menghapus..." : "Ya, Hapus Foto"}
    </button>
  );
}

export default function DeleteGalleryDialog({
  galleryId,
  galleryTitle,
}: {
  galleryId: string;
  galleryTitle: string;
}) {
  const [open, setOpen] = useState(false);

  const [state, formAction, pending] = useActionState(
    deleteGallery,
    initialState
  );

  useEffect(() => {
    if (!state.message) return;

    window.dispatchEvent(
      new CustomEvent("gallery-toast", {
        detail: {
          message: state.message,
          success: state.success,
        },
      })
    );

    if (state.success) {
      setOpen(false);
    }
  }, [state]);

  function closeDialog() {
    if (pending) return;
    setOpen(false);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        style={{
          padding: "8px 12px",
          borderRadius: 7,
          border: "1px solid rgba(255,107,122,.2)",
          background: "rgba(255,107,122,.08)",
          color: "#ff6b7a",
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
              closeDialog();
            }
          }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1500,
            background: "rgba(2,7,15,.78)",
            backdropFilter: "blur(8px)",
            display: "grid",
            placeItems: "center",
            padding: 20,
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: 420,
              padding: 25,
              borderRadius: 17,
              background: "#0d1521",
              border: "1px solid rgba(255,107,122,.2)",
              boxShadow: "0 25px 80px rgba(0,0,0,.5)",
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                display: "grid",
                placeItems: "center",
                borderRadius: 13,
                background: "rgba(255,107,122,.1)",
                color: "#ff6b7a",
                fontSize: 22,
                marginBottom: 17,
              }}
            >
              !
            </div>

            <span
              style={{
                color: "#ff6b7a",
                fontSize: 10,
                fontWeight: 800,
                letterSpacing: 1,
              }}
            >
              DELETE GALLERY
            </span>

            <h3
              style={{
                color: "#edf5ff",
                fontSize: 19,
                margin: "7px 0 10px",
              }}
            >
              Hapus Foto Galeri?
            </h3>

            <p
              style={{
                color: "#8291a8",
                fontSize: 12,
                lineHeight: 1.7,
                marginBottom: 23,
              }}
            >
              Apakah kamu yakin ingin menghapus foto{" "}
              <strong style={{ color: "#edf5ff" }}>
                "{galleryTitle}"
              </strong>
              ? Data foto akan dihapus dari database dan tidak lagi muncul
              di daftar galeri.
            </p>

            <form action={formAction}>
              <input
                type="hidden"
                name="id"
                value={galleryId}
              />

              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: 10,
                }}
              >
                <button
                  type="button"
                  onClick={closeDialog}
                  disabled={pending}
                  style={{
                    padding: "11px 17px",
                    borderRadius: 9,
                    border: "1px solid rgba(130,145,168,.2)",
                    background: "transparent",
                    color: "#aab8ca",
                    fontSize: 12,
                    cursor: pending ? "not-allowed" : "pointer",
                  }}
                >
                  Batal
                </button>

                <DeleteButton pending={pending} />
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
