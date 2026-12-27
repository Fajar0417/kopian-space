
"use client";

import { useActionState, useEffect, useState } from "react";

import { useFormStatus } from "react-dom";
import { createMenu, type ActionState } from "./actions";
import { upload } from "@vercel/blob/client";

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
                    : "Simpan Menu"}
        </button>
    );
}

export default function CreateMenuDialog({ categories }: Props) {
    const [isOpen, setIsOpen] = useState(false);
    const [imageUrl, setImageUrl] = useState("");
    const [uploading, setUploading] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [uploadError, setUploadError] = useState("");
    const [state, formAction] = useActionState(

        createMenu,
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
        setImageUrl("");
        setUploadProgress(0);

        try {
            const safeName = file.name
                .replace(/[^a-zA-Z0-9._-]/g, "-");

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
                            <form
                                action={formAction}
                                onSubmit={(event) => {
                                    if (uploading) {
                                        event.preventDefault();
                                    }
                                }}
                            >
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
                                        Upload Gambar Menu

                                        <input
                                            type="file"
                                            accept="image/jpeg,image/png,image/webp"
                                            onChange={handleImageChange}
                                            style={inputStyle}
                                            disabled={uploading}
                                        />

                                        <span style={{ color: "#8291a8", fontSize: 11 }}>
                                            JPG, PNG, WebP. Maksimal 5 MB.
                                        </span>
                                    </label>

                                    {uploading && (
                                        <div style={{ color: "#42e8ff", fontSize: 12 }}>
                                            Mengunggah gambar... {Math.round(uploadProgress)}%
                                        </div>
                                    )}

                                    {uploadError && (
                                        <div style={{ color: "#fb7272", fontSize: 12 }}>
                                            {uploadError}
                                        </div>
                                    )}

                                    {imageUrl && (
                                        <div>
                                            <img
                                                src={imageUrl}
                                                alt="Preview menu"
                                                style={{
                                                    width: 150,
                                                    height: 120,
                                                    objectFit: "cover",
                                                    borderRadius: 10,
                                                    border: "1px solid rgba(66,232,255,.3)",
                                                }}
                                            />

                                            <p style={{ color: "#69f0ae", fontSize: 11 }}>
                                                ✓ Gambar berhasil diunggah
                                            </p>

                                            <button
                                                type="button"
                                                onClick={() => setImageUrl("")}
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

                                    <SubmitButton disabled={uploading} />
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
