
"use client";

import { useActionState, useEffect, useState } from "react";
import { useFormStatus } from "react-dom";
import { upload } from "@vercel/blob/client";
import { updateGallery, type ActionState } from "./actions";

type GalleryData = {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  isPublished: boolean;
};

const initialState: ActionState = {
  success: false,
  message: "",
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
        background: pending || disabled ? "#526174" : "#42e8ff",
        color: "#07111e",
        fontWeight: 800,
        fontSize: 12,
        cursor: pending || disabled ? "not-allowed" : "pointer",
      }}
    >
      {pending ? "Menyimpan..." : "Simpan Perubahan"}
    </button>
  );
}

export default function EditGalleryDialog({
  gallery,
}: {
  gallery: GalleryData;
}) {
  const [open, setOpen] = useState(false);
  const [imageUrl, setImageUrl] = useState(gallery.image);
  const [preview, setPreview] = useState(gallery.image);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadError, setUploadError] = useState("");

  const [state, formAction] = useActionState(
    updateGallery,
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
      setImageUrl(gallery.image);
      setPreview(gallery.image);
      setUploadProgress(0);
      setUploadError("");
    }
  }, [state, gallery.image]);

  async function handleImageChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setUploadError("Gunakan format JPG, PNG, atau WebP.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setUploadError("Ukuran foto maksimal 5 MB.");
      event.target.value = "";
      return;
    }

    setPreview(URL.createObjectURL(file));
    setUploadError("");
    setUploading(true);
    setUploadProgress(0);

    try {
      const safeName = file.name.replace(
        /[^a-zA-Z0-9._-]/g,
        "-"
      );

     const extension = file.name.split(".").pop()?.toLowerCase() || "jpg";
const safeFileName = `${Date.now()}-${Math.random()
  .toString(36)
  .slice(2)}.${extension}`;

const blob = await upload(
  `berita/${safeFileName}`,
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
      console.error("Gallery upload error:", error);

      setUploadError(
        error instanceof Error
          ? error.message
          : "Upload foto gagal. Silakan coba kembali."
      );

      setPreview(gallery.image);
      setImageUrl(gallery.image);
      event.target.value = "";
    } finally {
      setUploading(false);
    }
  }

  function closeDialog() {
    if (uploading) return;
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
          border: "1px solid rgba(66,232,255,.2)",
          background: "rgba(66,232,255,.08)",
          color: "#42e8ff",
          fontSize: 11,
          fontWeight: 700,
          cursor: "pointer",
        }}
      >
        Edit
      </button>

      {open && (
        <div
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeDialog();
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
              maxWidth: 520,
              maxHeight: "90vh",
              overflowY: "auto",
              padding: 25,
              borderRadius: 17,
              background: "#0d1521",
              border: "1px solid rgba(66,232,255,.18)",
              boxShadow: "0 25px 80px rgba(0,0,0,.5)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 22,
              }}
            >
              <div>
                <span
                  style={{
                    color: "#42e8ff",
                    fontSize: 10,
                    fontWeight: 800,
                    letterSpacing: 1,
                  }}
                >
                  GALLERY MANAGEMENT
                </span>

                <h3
                  style={{
                    color: "#edf5ff",
                    fontSize: 19,
                    margin: "6px 0 0",
                  }}
                >
                  Edit Foto Galeri
                </h3>
              </div>

              <button
                type="button"
                onClick={closeDialog}
                disabled={uploading}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "#8291a8",
                  fontSize: 23,
                  cursor: "pointer",
                }}
              >
                ×
              </button>
            </div>

            <form
              action={formAction}
              onSubmit={(event) => {
                if (uploading || !imageUrl) {
                  event.preventDefault();

                  if (!uploading && !imageUrl) {
                    setUploadError("Foto galeri wajib tersedia.");
                  }
                }
              }}
            >
              <input
                type="hidden"
                name="id"
                value={gallery.id}
              />

              <div style={{ marginBottom: 16 }}>
                <label style={labelStyle}>Judul Foto</label>
                <input
                  name="title"
                  required
                  defaultValue={gallery.title}
                  style={inputStyle}
                />
              </div>

              <div style={{ marginBottom: 16 }}>
                <label style={labelStyle}>Kategori</label>
                <select
                  name="category"
                  defaultValue={gallery.category}
                  style={inputStyle}
                >
                  <option value="">Pilih kategori</option>
                  <option value="Interior">Interior</option>
                  <option value="Coffee">Coffee</option>
                  <option value="Food">Food</option>
                  <option value="Event">Event</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div style={{ marginBottom: 16 }}>
                <label style={labelStyle}>Deskripsi</label>
                <textarea
                  name="description"
                  rows={3}
                  defaultValue={gallery.description}
                  style={{
                    ...inputStyle,
                    resize: "vertical",
                  }}
                />
              </div>

              <div style={{ marginBottom: 16 }}>
                <label style={labelStyle}>Foto Galeri</label>

                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleImageChange}
                  disabled={uploading}
                  style={{
                    ...inputStyle,
                    padding: 10,
                  }}
                />

                <small style={{ color: "#8291a8", fontSize: 10 }}>
                  JPG, PNG, WebP · Maksimal 5 MB
                </small>

                {preview && (
                  <div style={{ marginTop: 14 }}>
                    <img
                      src={preview}
                      alt="Preview foto"
                      style={{
                        width: "100%",
                        maxHeight: 210,
                        objectFit: "cover",
                        borderRadius: 10,
                      }}
                    />

                    <small
                      style={{
                        display: "block",
                        marginTop: 7,
                        color: uploading
                          ? "#8291a8"
                          : uploadError
                            ? "#ff6b7a"
                            : "#42e8a0",
                        fontSize: 11,
                      }}
                    >
                      {uploading
                        ? "Sedang mengunggah foto..."
                        : uploadError
                          ? "Upload foto gagal."
                          : "Foto siap disimpan."}
                    </small>
                  </div>
                )}

                {uploading && (
                  <div
                    style={{
                      height: 5,
                      background: "rgba(130,145,168,.2)",
                      borderRadius: 10,
                      marginTop: 12,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        width: `${uploadProgress}%`,
                        background: "#42e8ff",
                        transition: "width .2s",
                      }}
                    />
                  </div>
                )}

                {uploadError && (
                  <p
                    style={{
                      color: "#ff6b7a",
                      fontSize: 11,
                      marginTop: 8,
                    }}
                  >
                    {uploadError}
                  </p>
                )}

                <input
                  type="hidden"
                  name="image"
                  value={imageUrl}
                />
              </div>

              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 9,
                  color: "#aab8ca",
                  fontSize: 12,
                  marginBottom: 22,
                }}
              >
                <input
                  type="checkbox"
                  name="isPublished"
                  defaultChecked={gallery.isPublished}
                  style={{ accentColor: "#42e8ff" }}
                />
                Publikasikan foto
              </label>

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
                  disabled={uploading}
                  style={cancelButtonStyle}
                >
                  Batal
                </button>

                <SubmitButton
                  disabled={uploading || !imageUrl}
                />
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

const labelStyle: React.CSSProperties = {
  display: "block",
  color: "#aab8ca",
  fontSize: 11,
  fontWeight: 700,
  marginBottom: 8,
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "11px 12px",
  borderRadius: 8,
  border: "1px solid rgba(130,145,168,.2)",
  background: "#111e2d",
  color: "#edf5ff",
  fontSize: 12,
  outline: "none",
};

const cancelButtonStyle: React.CSSProperties = {
  padding: "11px 17px",
  borderRadius: 9,
  border: "1px solid rgba(130,145,168,.2)",
  background: "transparent",
  color: "#aab8ca",
  fontSize: 12,
  cursor: "pointer",
};
