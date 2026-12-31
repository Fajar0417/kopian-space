
"use client";

import { useActionState, useEffect, useState } from "react";
import { useFormStatus } from "react-dom";
import { upload } from "@vercel/blob/client";
import { updateNews, type ActionState } from "./actions";

type NewsData = {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  isPublished: boolean;
};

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
      className="admin-primary-btn"
      style={{ opacity: pending ? 0.6 : 1 }}
    >
      {pending ? "Menyimpan..." : "Simpan Perubahan"}
    </button>
  );
}

export default function EditNewsDialog({
  news,
}: {
  news: NewsData;
}) {
  const [open, setOpen] = useState(false);

  const [state, formAction] = useActionState(
    updateNews,
    initialState
  );

  const [imageUrl, setImageUrl] = useState(news.image);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadError, setUploadError] = useState("");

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

  async function handleImageChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setUploadError("Format gambar harus JPG, PNG, atau WebP.");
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
      const blob = await upload(
        `berita/${Date.now()}-${file.name}`,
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
      console.error("UPLOAD NEWS IMAGE ERROR:", error);
      setUploadError("Gagal mengunggah gambar. Silakan coba lagi.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setImageUrl(news.image);
          setUploadError("");
          setOpen(true);
        }}
        className="admin-secondary-btn"
      >
        Edit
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
            zIndex: 999,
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
              maxWidth: 650,
              maxHeight: "90vh",
              overflowY: "auto",
              padding: 25,
            }}
          >
            <div className="admin-panel-head">
              <div>
                <span className="admin-eyebrow">
                  NEWS MANAGEMENT
                </span>
                <h3>Edit Berita</h3>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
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
              <input type="hidden" name="id" value={news.id} />

              <div style={{ display: "grid", gap: 16, marginTop: 22 }}>
                <label className="admin-form-group">
                  <span>Judul Berita *</span>
                  <input
                    name="title"
                    type="text"
                    required
                    defaultValue={news.title}
                    className="admin-input"
                  />
                </label>

                <label className="admin-form-group">
                  <span>Ringkasan</span>
                  <textarea
                    name="excerpt"
                    rows={3}
                    defaultValue={news.excerpt}
                    className="admin-input"
                  />
                </label>

                <label className="admin-form-group">
                  <span>Isi Berita *</span>
                  <textarea
                    name="content"
                    rows={8}
                    required
                    defaultValue={news.content}
                    className="admin-input"
                  />
                </label>

                <div className="admin-form-group">
                  <span>Gambar Berita</span>

                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleImageChange}
                    disabled={uploading}
                    className="admin-input"
                  />

                  {uploading && (
                    <div style={{ marginTop: 8 }}>
                      <div style={{
                        height: 5,
                        background: "rgba(130,145,168,.2)",
                        borderRadius: 10,
                        overflow: "hidden",
                      }}>
                        <div style={{
                          height: "100%",
                          width: `${uploadProgress}%`,
                          background: "#42e8ff",
                          transition: "width .2s",
                        }} />
                      </div>
                      <small style={{ color: "#8291a8" }}>
                        Mengunggah {Math.round(uploadProgress)}%
                      </small>
                    </div>
                  )}

                  {uploadError && (
                    <small style={{ color: "#ff7777" }}>
                      {uploadError}
                    </small>
                  )}

                  {imageUrl && (
                    <img
                      src={imageUrl}
                      alt="Preview berita"
                      style={{
                        width: "100%",
                        maxHeight: 190,
                        objectFit: "cover",
                        borderRadius: 10,
                        marginTop: 10,
                      }}
                    />
                  )}

                  <input
                    type="hidden"
                    name="image"
                    value={imageUrl}
                  />
                </div>

                <label style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  color: "#aab8ca",
                  fontSize: 12,
                }}>
                  <input
                    type="checkbox"
                    name="isPublished"
                    defaultChecked={news.isPublished}
                  />
                  Publikasikan berita
                </label>

                <div style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: 10,
                  marginTop: 8,
                }}>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="admin-secondary-btn"
                  >
                    Batal
                  </button>

                  <SubmitButton />
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
