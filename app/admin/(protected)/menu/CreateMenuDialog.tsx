
"use client";

import { useActionState, useEffect, useState } from "react";
import { useFormStatus } from "react-dom";
import { createMenu, type ActionState } from "./actions";

const initialState: ActionState = {
  success: false,
  message: "",
};

type CategoryOption = {
  id: string;
  name: string;
};

type Props = {
  categories: CategoryOption[];
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      style={{
        padding: "11px 18px",
        borderRadius: 9,
        border: "none",
        background: "#42e8ff",
        color: "#07131b",
        fontWeight: 800,
        cursor: pending ? "not-allowed" : "pointer",
        opacity: pending ? 0.6 : 1,
      }}
    >
      {pending ? "Menyimpan..." : "Simpan Menu"}
    </button>
  );
}

export default function CreateMenuDialog({ categories }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [state, formAction] = useActionState(
    createMenu,
    initialState
  );

  useEffect(() => {
    if (!state.message) return;

    if (state.success) {
      setIsOpen(false);
    }

    window.dispatchEvent(
      new CustomEvent("menu-toast", {
        detail: {
          message: state.message,
          success: state.success,
        },
      })
    );
  }, [state]);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        style={{
          padding: "11px 18px",
          borderRadius: 9,
          border: "none",
          background: "#42e8ff",
          color: "#07131b",
          fontWeight: 800,
          fontSize: 12,
          cursor: "pointer",
        }}
      >
        + Tambah Menu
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
            aria-labelledby="create-menu-title"
            onClick={(event) => event.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: 520,
              maxHeight: "90vh",
              overflowY: "auto",
              padding: 26,
              borderRadius: 16,
              border: "1px solid rgba(66,232,255,.2)",
              background: "#0d1521",
              boxShadow: "0 20px 70px rgba(0,0,0,.5)",
            }}
          >
            <div style={{ marginBottom: 22 }}>
              <span className="admin-eyebrow">MENU MANAGEMENT</span>
              <h3
                id="create-menu-title"
                style={{ fontSize: 20, marginTop: 8 }}
              >
                Tambah Menu Baru
              </h3>
              <p style={{
                color: "#8291a8",
                fontSize: 12,
                marginTop: 6,
              }}>
                Masukkan informasi menu Kopian Space.
              </p>
            </div>

            {categories.length === 0 ? (
              <div style={{
                padding: 14,
                borderRadius: 9,
                background: "rgba(251,191,36,.08)",
                border: "1px solid rgba(251,191,36,.2)",
                color: "#fbbf24",
                fontSize: 12,
                lineHeight: 1.6,
              }}>
                Belum ada kategori. Buat kategori terlebih dahulu
                sebelum menambahkan menu.
              </div>
            ) : (
              <form action={formAction}>
                <div style={{ display: "grid", gap: 16 }}>
                  <label style={fieldStyle}>
                    Nama Menu
                    <input
                      name="name"
                      type="text"
                      placeholder="Contoh: Kopi Susu Aren"
                      required
                      style={inputStyle}
                    />
                  </label>

                  <label style={fieldStyle}>
                    Kategori
                    <select
                      name="categoryId"
                      required
                      defaultValue=""
                      style={inputStyle}
                    >
                      <option value="" disabled>
                        Pilih kategori
                      </option>
                      {categories.map((category) => (
                        <option key={category.id} value={category.id}>
                          {category.name}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label style={fieldStyle}>
                    Harga (Rupiah)
                    <input
                      name="price"
                      type="number"
                      min="1"
                      step="1"
                      placeholder="Contoh: 18000"
                      required
                      style={inputStyle}
                    />
                  </label>

                  <label style={fieldStyle}>
                    URL Gambar
                    <input
                      name="image"
                      type="url"
                      placeholder="https://contoh.com/gambar-menu.jpg"
                      style={inputStyle}
                    />
                  </label>

                  <label style={fieldStyle}>
                    Deskripsi
                    <textarea
                      name="description"
                      rows={3}
                      placeholder="Deskripsikan menu..."
                      style={{
                        ...inputStyle,
                        resize: "vertical",
                      }}
                    />
                  </label>

                  <label style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    color: "#aab8ca",
                    fontSize: 12,
                    cursor: "pointer",
                  }}>
                    <input
                      type="checkbox"
                      name="isPublished"
                    />
                    Publikasikan menu langsung
                  </label>
                </div>

                {state.message && !state.success && (
                  <div style={{
                    padding: 12,
                    marginTop: 18,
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

                <div style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: 10,
                  marginTop: 24,
                }}>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    style={cancelButtonStyle}
                  >
                    Batal
                  </button>

                  <SubmitButton />
                </div>
              </form>
            )}

            {categories.length === 0 && (
              <div style={{
                display: "flex",
                justifyContent: "flex-end",
                marginTop: 20,
              }}>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  style={cancelButtonStyle}
                >
                  Tutup
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

const fieldStyle = {
  display: "grid",
  gap: 8,
  color: "#aab8ca",
  fontSize: 12,
  fontWeight: 700,
};

const inputStyle = {
  width: "100%",
  boxSizing: "border-box" as const,
  padding: "12px 13px",
  borderRadius: 9,
  border: "1px solid rgba(130,145,168,.25)",
  background: "#080f1a",
  color: "#edf5ff",
  outline: "none",
  fontSize: 12,
};

const cancelButtonStyle = {
  padding: "11px 17px",
  borderRadius: 9,
  border: "1px solid rgba(130,145,168,.3)",
  background: "transparent",
  color: "#aab8ca",
  cursor: "pointer",
};
