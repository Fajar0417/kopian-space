
"use client";

import { useActionState, useEffect, useState } from "react";
import { useFormStatus } from "react-dom";
import { updateCategory, type ActionState } from "./actions";

const initialState: ActionState = {
  success: false,
  message: "",
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      style={{
        padding: "12px 18px",
        borderRadius: 9,
        border: "none",
        background: "#42e8ff",
        color: "#061018",
        fontWeight: 800,
        cursor: pending ? "not-allowed" : "pointer",
        opacity: pending ? 0.6 : 1,
      }}
    >
      {pending ? "Menyimpan..." : "Simpan Perubahan"}
    </button>
  );
}

type Props = {
  categoryId: string;
  categoryName: string;
};

export default function EditCategoryDialog({
  categoryId,
  categoryName,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [state, formAction] = useActionState(
    updateCategory,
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
          border: "1px solid rgba(66,232,255,.3)",
          background: "rgba(66,232,255,.08)",
          color: "#42e8ff",
          fontSize: 12,
          fontWeight: 700,
          cursor: "pointer",
        }}
      >
        Edit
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
            role="dialog"
            aria-modal="true"
            aria-labelledby={`edit-category-title-${categoryId}`}
            onClick={(event) => event.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: 480,
              padding: 26,
              borderRadius: 16,
              border: "1px solid rgba(66,232,255,.25)",
              background: "#0d1521",
              boxShadow: "0 20px 70px rgba(0,0,0,.5)",
            }}
          >
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 24,
            }}>
              <div>
                <span className="admin-eyebrow">EDIT CATEGORY</span>
                <h3
                  id={`edit-category-title-${categoryId}`}
                  style={{ marginTop: 8, fontSize: 20 }}
                >
                  Edit Kategori
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Tutup popup"
                style={{
                  background: "transparent",
                  border: "none",
                  color: "#8291a8",
                  fontSize: 24,
                  cursor: "pointer",
                }}
              >
                ×
              </button>
            </div>

            <form action={formAction}>
              <input
                type="hidden"
                name="id"
                value={categoryId}
              />

              <label
                htmlFor={`edit-category-${categoryId}`}
                style={{
                  display: "block",
                  color: "#8291a8",
                  fontSize: 12,
                  marginBottom: 9,
                }}
              >
                Nama Kategori
              </label>

              <input
                id={`edit-category-${categoryId}`}
                type="text"
                name="name"
                defaultValue={categoryName}
                required
                maxLength={100}
                style={{
                  width: "100%",
                  boxSizing: "border-box",
                  padding: "13px 15px",
                  borderRadius: 10,
                  border: "1px solid rgba(130,145,168,.25)",
                  background: "#080f19",
                  color: "#edf5ff",
                  outline: "none",
                  marginBottom: 12,
                }}
              />

              {state.message && !state.success && (
                <p style={{
                  color: "#fb7272",
                  fontSize: 12,
                  marginBottom: 15,
                }}>
                  {state.message}
                </p>
              )}

              <div style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: 10,
                marginTop: 12,
              }}>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  style={{
                    padding: "12px 18px",
                    borderRadius: 9,
                    border: "1px solid rgba(130,145,168,.3)",
                    background: "transparent",
                    color: "#aab8ca",
                    cursor: "pointer",
                  }}
                >
                  Batal
                </button>

                <SubmitButton />
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
