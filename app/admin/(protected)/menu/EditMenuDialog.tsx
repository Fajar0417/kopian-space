
"use client";

import { useActionState, useEffect, useState } from "react";
import { useFormStatus } from "react-dom";
import { upload } from "@vercel/blob/client";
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
   isFeatured: boolean;
};

type Props = {
  menu: MenuData;
  categories: CategoryOption[];
};

function SubmitButton({ disabled }: { disabled: boolean }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending || disabled}
      style={{
        padding: "11px 18px",
        borderRadius: 9,
        border: "none",
        background: "#42e8ff",
        color: "#07131b",
        fontWeight: 800,
        cursor: pending || disabled ? "not-allowed" : "pointer",
        opacity: pending || disabled ? 0.6 : 1,
      }}
    >
      {pending
        ? "Menyimpan..."
        : disabled
          ? "Menunggu Upload..."
          : "Simpan Perubahan"}
    </button>
  );
}

export default function EditMenuDialog({
  menu,
  categories,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [imageUrl, setImageUrl] = useState(menu.image || "");
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadError, setUploadError] = useState("");

  const [state, formAction] = useActionState(
    updateMenu,
    initialState
  );

  async function handleImageChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setUploadError("Gunakan gambar JPG, PNG, atau WebP.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setUploadError("Ukuran gambar maksimal 5 MB.");
      event.target.value = "";
      return;
    }

    setUploading(true);
    setUploadError("");
    setUploadProgress(0);

    try {
      const safeName = file.name.replace(
        /[^a-zA-Z0-9._-]/g,
        "-"
      );

      const blob = await upload(
        `menu/${Date.now()}-${safeName}`,
        file,
        {
          access: "public",
          handleUploadUrl: "/api/upload",
          onUploadProgress: (progress) => {
            setUploadProgress(progress.percentage);
          },
        }
      );

      setImageUrl(blob.url);
    } catch (error) {
      setUploadError(
        error instanceof Error
          ? error.message
          : "Gagal mengunggah gambar."
      );
    } finally {
      setUploading(false);
    }
  }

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

  function closeDialog() {
    if (uploading) return;
    setIsOpen(false);
  }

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
          onClick={closeDialog}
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
              <span className="admin-eyebrow">
                MENU MANAGEMENT
              </span>

              <h3
                id={`edit-menu-title-${menu.id}`}
                style={{ fontSize: 20, marginTop: 8 }}
              >
                Edit Menu
              </h3>

              <p
                style={{
                  color: "#8291a8",
                  fontSize: 12,
                  marginTop: 6,
                }}
              >
                Perbarui informasi menu Kopian Space.
              </p>
            </div>

            <form
              action={formAction}
              onSubmit={(event) => {
                if (uploading) {
                  event.preventDefault();
                }
              }}
            >
              <input
                type="hidden"
                name="id"
                value={menu.id}
              />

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
                      <option
                        key={category.id}
                        value={category.id}
                      >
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
                  Gambar Menu

                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleImageChange}
                    style={inputStyle}
                    disabled={uploading}
                  />

                  <span
                    style={{
                      color: "#8291a8",
                      fontSize: 11,
                    }}
                  >
                    JPG, PNG, WebP. Maksimal 5 MB.
                  </span>
                </label>

                {uploading && (
                  <div>
                    <div
                      style={{
                        color: "#42e8ff",
                        fontSize: 12,
                        marginBottom: 8,
                      }}
                    >
                      Mengunggah gambar...{" "}
                      {Math.round(uploadProgress)}%
                    </div>

                    <div
                      style={{
                        height: 5,
                        borderRadius: 10,
                        background: "#263447",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: `${uploadProgress}%`,
                          height: "100%",
                          background: "#42e8ff",
                          transition: "width .2s ease",
                        }}
                      />
                    </div>
                  </div>
                )}

                {uploadError && (
                  <div
                    style={{
                      color: "#fb7272",
                      fontSize: 12,
                    }}
                  >
                    {uploadError}
                  </div>
                )}

                {imageUrl && (
                  <div>
                    <img
                      src={imageUrl}
                      alt="Preview gambar menu"
                      style={{
                        width: 150,
                        height: 120,
                        objectFit: "cover",
                        borderRadius: 10,
                        border:
                          "1px solid rgba(66,232,255,.3)",
                      }}
                    />

                    <p
                      style={{
                        color: "#69f0ae",
                        fontSize: 11,
                        marginTop: 8,
                      }}
                    >
                      ✓ Gambar menu tersedia
                    </p>

                    <button
                      type="button"
                      onClick={() => {
                        setImageUrl("");
                        setUploadError("");
                      }}
                      disabled={uploading}
                      style={cancelButtonStyle}
                    >
                      Hapus Gambar
                    </button>
                  </div>
                )}

                <input
                  type="hidden"
                  name="image"
                  value={imageUrl}
                />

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

                <label
  style={{
    display: "flex",
    alignItems: "center",
    gap: 10,
    color: "#aab8ca",
    fontSize: 12,
    cursor: "pointer",
  }}
>
  <input
    type="checkbox"
    name="isPublished"
    defaultChecked={menu.isPublished}
  />
  Publikasikan menu
</label>

<label
  style={{
    display: "flex",
    alignItems: "center",
    gap: 10,
    color: "#e4b47e",
    fontSize: 12,
    cursor: "pointer",
  }}
>
  <input
    type="checkbox"
    name="isFeatured"
    defaultChecked={menu.isFeatured}
  />
  ✦ Jadikan Menu Favorit
</label>
              </div>

              {state.message && !state.success && (
                <div style={errorStyle}>
                  {state.message}
                </div>
              )}

              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: 10,
                  marginTop: 24,
                }}
              >
                <button
                  type="button"
                  onClick={closeDialog}
                  disabled={uploading}
                  style={cancelButtonStyle}
                >
                  Batal
                </button>

                <SubmitButton disabled={uploading} />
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
