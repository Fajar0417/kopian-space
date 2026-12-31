
"use client";

import { useActionState, useEffect, useState } from "react";
import { useFormStatus } from "react-dom";
import { createCategory, type ActionState } from "./actions";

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
      {pending ? "Menyimpan..." : "Simpan Kategori"}
    </button>
  );
}

export default function CreateCategoryDialog() {
  const [isOpen, setIsOpen] = useState(false);
  const [state, formAction] = useActionState(
    createCategory,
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
    padding: "12px 20px",
    border: "1px solid rgba(229, 180, 119, .5)",
    borderRadius: 10,
    background: "linear-gradient(135deg, #e5b477, #b8753e)",
    color: "#1b120b",
    fontWeight: 800,
    cursor: "pointer",
    boxShadow: "0 0 22px rgba(213, 154, 88, .18)",
    transition: "all .25s ease",
  }}
>
  + Tambah Kategori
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
            aria-labelledby="category-dialog-title"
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
                <span className="admin-eyebrow">NEW CATEGORY</span>
                <h3
                  id="category-dialog-title"
                  style={{ marginTop: 8, fontSize: 20 }}
                >
                  Tambah Kategori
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
              <label
                htmlFor="category-name"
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
                id="category-name"
                type="text"
                name="name"
                placeholder="Contoh: Coffee"
                required
                maxLength={100}
                autoFocus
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
