
"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { del } from "@vercel/blob";

export type ActionState = {
  success: boolean;
  message: string;
};

function getGalleryData(formData: FormData) {
  return {
    title: String(formData.get("title") || "").trim(),
    description: String(formData.get("description") || "").trim(),
    image: String(formData.get("image") || "").trim(),
    category: String(formData.get("category") || "").trim(),
    isPublished: formData.get("isPublished") === "on",
  };
}

function revalidateGallery() {
  revalidatePath("/admin/galeri");
  revalidatePath("/galeri");
  revalidatePath("/");
}

export async function createGallery(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const data = getGalleryData(formData);

  if (!data.title || !data.image) {
    return {
      success: false,
      message: "Judul dan foto galeri wajib diisi.",
    };
  }

  try {
    await prisma.gallery.create({
      data: {
        title: data.title,
        description: data.description || null,
        image: data.image,
        category: data.category || null,
        isPublished: data.isPublished,
      },
    });

    revalidateGallery();

    return {
      success: true,
      message: "Foto galeri berhasil ditambahkan.",
    };
  } catch (error) {
    console.error("CREATE GALLERY ERROR:", error);

    return {
      success: false,
      message: "Gagal menambahkan foto galeri.",
    };
  }
}


export async function updateGallery(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const id = String(formData.get("id") || "").trim();
  const data = getGalleryData(formData);

  if (!id || !data.title || !data.image) {
    return {
      success: false,
      message: "Data galeri belum lengkap.",
    };
  }

  try {
    // Ambil data foto lama.
    const oldGallery = await prisma.gallery.findUnique({
      where: { id },
      select: { image: true },
    });

    if (!oldGallery) {
      return {
        success: false,
        message: "Data galeri tidak ditemukan.",
      };
    }

    // Perbarui data galeri.
    await prisma.gallery.update({
      where: { id },
      data: {
        title: data.title,
        description: data.description || null,
        image: data.image,
        category: data.category || null,
        isPublished: data.isPublished,
      },
    });

    // Hapus foto lama jika foto benar-benar diganti.
    if (oldGallery.image !== data.image) {
      try {
        await del(oldGallery.image);
      } catch (blobError) {
        console.error("DELETE OLD GALLERY IMAGE ERROR:", blobError);
      }
    }

    revalidateGallery();

    return {
      success: true,
      message: "Foto galeri berhasil diperbarui.",
    };
  } catch (error) {
    console.error("UPDATE GALLERY ERROR:", error);

    return {
      success: false,
      message: "Gagal memperbarui foto galeri.",
    };
  }
}


export async function deleteGallery(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const id = String(formData.get("id") || "").trim();

  if (!id) {
    return {
      success: false,
      message: "ID galeri tidak ditemukan.",
    };
  }

  try {
    // Ambil data galeri terlebih dahulu.
    const gallery = await prisma.gallery.findUnique({
      where: { id },
    });

    if (!gallery) {
      return {
        success: false,
        message: "Data galeri tidak ditemukan.",
      };
    }

    // Hapus foto dari Vercel Blob.
    await del(gallery.image);

    // Hapus data galeri dari database.
    await prisma.gallery.delete({
      where: { id },
    });

    revalidateGallery();

    return {
      success: true,
      message: "Foto galeri dan file gambarnya berhasil dihapus.",
    };
  } catch (error) {
    console.error("DELETE GALLERY ERROR:", error);

    return {
      success: false,
      message: "Gagal menghapus foto galeri. Silakan coba lagi.",
    };
  }
}
