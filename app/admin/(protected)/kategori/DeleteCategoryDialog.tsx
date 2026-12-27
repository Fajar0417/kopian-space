
"use client";

import { useActionState, useEffect, useState } from "react";
import { useFormStatus } from "react-dom";
import { deleteCategory, type ActionState } from "./actions";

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
        padding: "11px 17px",
        borderRadius: 9,
        border: "none",
        background: "#fb7272",
        color: "#190707",
        fontWeight: 800,
        cursor: pending ? "not-allowed" : "pointer",
        opacity: pending ? 0.6 : 1,
      }}
    >
      {pending ? "Menghapus..." : "Ya, Hapus"}
    </button>
  );
}

type Props = {
  categoryId: string;
  categoryName: string;
};

export default function DeleteCategoryDialog({
  categoryId,
  categoryName,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [state, formAction] = useActionState(
    deleteCategory,
    initialState
  );

useEffect(() => {
  if (!state.message) return;

  if (state.success) {
    setIsOpen(false);
  }

  window.dispatchEvent(
    new CustomEvent("category-toast", {
      detail: {
        message: state.message,
        success: state.success,
      },
    })
  );
}, [state.success, state.message]);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        style={{
          padding: "8px 13px",
          borderRadius: 8,
          border: "1px solid rgba(251,114,114,.3)",
          background: "rgba(251,114,114,.08)",
          color: "#fb7272",
          fontSize: 12,
          fontWeight: 700,
          cursor: "pointer",
        }}
      >
        Hapus
      </button>

      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1000,
            background: "rgba(0,0,0,.75)",
            backdropFilter: "blur(6px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 20,
          }}
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby={`delete-category-title-${categoryId}`}
            onClick={(event) => event.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: 420,
              padding: 26,
              borderRadius: 16,
              border: "1px solid rgba(251,114,114,.25)",
              background: "#0d1521",
              boxShadow: "0 20px 70px rgba(0,0,0,.5)",
            }}
          >
            <div style={{ fontSize: 30, marginBottom: 15 }}>
              ⚠
            </div>

            <h3
              id={`delete-category-title-${categoryId}`}
              style={{ fontSize: 19, marginBottom: 12 }}
            >
              Hapus Kategori?
            </h3>

            <p style={{
              color: "#8291a8",
              fontSize: 13,
              lineHeight: 1.7,
              marginBottom: 20,
            }}>
              Apakah kamu yakin ingin menghapus kategori{" "}
              <strong style={{ color: "#edf5ff" }}>
                {categoryName}
              </strong>
              ? Kategori yang masih digunakan oleh menu tidak dapat dihapus.
            </p>

            {state.message && !state.success && (
              <div style={{
                padding: 12,
                marginBottom: 18,
                borderRadius: 9,
                background: "rgba(251,114,114,.08)",
                border: "1px solid rgba(251,114,114,.2)",
                color: "#fb7272",
                fontSize: 12,
                lineHeight: 1.6,
              }}>
                {state.message}
              </div>
            )}

            <form action={formAction}>
              <input
                type="hidden"
                name="id"
                value={categoryId}
              />

              <div style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: 10,
              }}>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  style={{
                    padding: "11px 17px",
                    borderRadius: 9,
                    border: "1px solid rgba(130,145,168,.3)",
                    background: "transparent",
                    color: "#aab8ca",
                    cursor: "pointer",
                  }}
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
