
"use client";

import { useActionState, useEffect, useState } from "react";
import { useFormStatus } from "react-dom";
import { updateMenu, type ActionState } from "./actions";

const initialState: ActionState = {
  success: false,
  message: "",
};

type CategoryOption = {
  id: string;
  name: string;
};

type MenuData = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  categoryId: string;
  isPublished: boolean;
};

type Props = {
  menu: MenuData;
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
      {pending ? "Menyimpan..." : "Simpan Perubahan"}
    </button>
  );
}

export default function EditMenuDialog({
  menu,
  categories,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [state, formAction] = useActionState(
    updateMenu,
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
            aria-labelledby={`edit-menu-title-${menu.id}`}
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
                id={`edit-menu-title-${menu.id}`}
                style={{ fontSize: 20, marginTop: 8 }}
              >
                Edit Menu
              </h3>
              <p style={{
                color: "#8291a8",
                fontSize: 12,
                marginTop: 6,
              }}>
                Perbarui informasi menu Kopian Space.
              </p>
            </div>

            <form action={formAction}>
              <input type="hidden" name="id" value={menu.id} />

              <div style={{ display: "grid", gap: 16 }}>
                <label style={fieldStyle}>
                  Nama Menu
                  <input
                    name="name"
                    type="text"
                    defaultValue={menu.name}
                    required
                    style={inputStyle}
                  />
                </label>

                <label style={fieldStyle}>
                  Kategori
                  <select
                    name="categoryId"
                    defaultValue={menu.categoryId}
                    required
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
                    defaultValue={menu.price}
                    required
                    style={inputStyle}
                  />
                </label>

                <label style={fieldStyle}>
                  URL Gambar
                  <input
                    name="image"
                    type="url"
                    defaultValue={menu.image}
                    placeholder="https://contoh.com/gambar-menu.jpg"
                    style={inputStyle}
                  />
                </label>

                <label style={fieldStyle}>
                  Deskripsi
                  <textarea
                    name="description"
                    rows={3}
                    defaultValue={menu.description}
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
                    defaultChecked={menu.isPublished}
                  />
                  Publikasikan menu
                </label>
              </div>

              {state.message && !state.success && (
                <div style={errorStyle}>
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

const errorStyle = {
  padding: 12,
  marginTop: 18,
  borderRadius: 9,
  background: "rgba(251,114,114,.08)",
  border: "1px solid rgba(251,114,114,.2)",
  color: "#fb7272",
  fontSize: 12,
  lineHeight: 1.6,
};
