
"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { del } from "@vercel/blob";

export type ActionState = {
  success: boolean;
  message: string;
};

function createSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function getMenuData(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const price = String(formData.get("price") ?? "").trim();
  const image = String(formData.get("image") ?? "").trim();
  const categoryId = String(formData.get("categoryId") ?? "").trim();
 const isPublished = formData.get("isPublished") === "on";
const isFeatured = formData.get("isFeatured") === "on";

return {
  name,
  description,
  price,
  image,
  categoryId,
  isPublished,
  isFeatured,
};
}

function isPrismaError(error: unknown, code: string) {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === code
  );
}

export async function createMenu(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const data = getMenuData(formData);

  if (!data.name || !data.price || !data.categoryId) {
    return {
      success: false,
      message: "Nama, harga, dan kategori wajib diisi.",
    };
  }

  const priceNumber = Number(data.price);

  if (!Number.isFinite(priceNumber) || priceNumber <= 0) {
    return {
      success: false,
      message: "Harga menu harus berupa angka lebih dari 0.",
    };
  }

  const slug = createSlug(data.name);

  if (!slug) {
    return {
      success: false,
      message: "Nama menu tidak valid.",
    };
  }

  try {
    const category = await prisma.category.findUnique({
      where: { id: data.categoryId },
      select: { id: true },
    });

    if (!category) {
      return {
        success: false,
        message: "Kategori yang dipilih tidak ditemukan.",
      };
    }

    await prisma.menu.create({
      data: {
        name: data.name,
        slug,
        description: data.description || null,
        price: data.price,
        image: data.image || null,
        categoryId: data.categoryId,
        isPublished: data.isPublished,
        isFeatured: data.isFeatured,
      },
    });

    revalidatePath("/admin/menu");
    revalidatePath("/");
    revalidatePath("/menu");

    return {
      success: true,
      message: "Menu berhasil ditambahkan.",
    };
  } catch (error) {
    if (isPrismaError(error, "P2002")) {
      return {
        success: false,
        message: "Slug menu sudah digunakan. Coba nama menu lain.",
      };
    }

    console.error("CREATE MENU ERROR:", error);

    return {
      success: false,
      message: "Gagal menambahkan menu. Silakan coba lagi.",
    };
  }
}


export async function updateMenu(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const id = String(formData.get("id") ?? "").trim();
  const data = getMenuData(formData);

  if (!id || !data.name || !data.price || !data.categoryId) {
    return {
      success: false,
      message: "Data menu belum lengkap.",
    };
  }

  const priceNumber = Number(data.price);

  if (!Number.isFinite(priceNumber) || priceNumber <= 0) {
    return {
      success: false,
      message: "Harga menu harus berupa angka lebih dari 0.",
    };
  }

  const slug = createSlug(data.name);

  if (!slug) {
    return {
      success: false,
      message: "Nama menu tidak valid.",
    };
  }

  try {
    const category = await prisma.category.findUnique({
      where: { id: data.categoryId },
      select: { id: true },
    });

    if (!category) {
      return {
        success: false,
        message: "Kategori yang dipilih tidak ditemukan.",
      };
    }

    // Ambil data menu sebelum diperbarui.
    const oldMenu = await prisma.menu.findUnique({
      where: { id },
      select: { image: true },
    });

    if (!oldMenu) {
      return {
        success: false,
        message: "Menu tidak ditemukan.",
      };
    }

    // Perbarui data menu terlebih dahulu.
    await prisma.menu.update({
      where: { id },
      data: {
        name: data.name,
        slug,
        description: data.description || null,
        price: data.price,
        image: data.image || null,
        categoryId: data.categoryId,
        isPublished: data.isPublished,
        isFeatured: data.isFeatured,
      },
    });

    // Hapus foto lama hanya jika foto benar-benar diganti.
    if (oldMenu.image && oldMenu.image !== data.image) {
      try {
        await del(oldMenu.image);
      } catch (blobError) {
        console.error("DELETE OLD MENU IMAGE ERROR:", blobError);
      }
    }

    revalidatePath("/admin/menu");
    revalidatePath("/");
    revalidatePath("/menu");

    return {
      success: true,
      message: "Menu berhasil diperbarui.",
    };
  } catch (error) {
    if (isPrismaError(error, "P2002")) {
      return {
        success: false,
        message: "Slug menu sudah digunakan oleh menu lain.",
      };
    }

    if (isPrismaError(error, "P2025")) {
      return {
        success: false,
        message: "Menu tidak ditemukan.",
      };
    }

    console.error("UPDATE MENU ERROR:", error);

    return {
      success: false,
      message: "Gagal memperbarui menu.",
    };
  }
}


export async function deleteMenu(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const id = String(formData.get("id") ?? "").trim();

  if (!id) {
    return {
      success: false,
      message: "ID menu tidak valid.",
    };
  }

  try {
    // Cari menu terlebih dahulu.
    const menu = await prisma.menu.findUnique({
      where: { id },
    });

    if (!menu) {
      return {
        success: false,
        message: "Menu tidak ditemukan.",
      };
    }

    // Hapus gambar dari Vercel Blob jika tersedia.
    if (menu.image) {
      await del(menu.image);
    }

    // Hapus data menu dari database.
    await prisma.menu.delete({
      where: { id },
    });

    revalidatePath("/admin/menu");
    revalidatePath("/");
    revalidatePath("/menu");

    return {
      success: true,
      message: "Menu dan foto berhasil dihapus.",
    };
  } catch (error) {
    console.error("DELETE MENU ERROR:", error);

    if (isPrismaError(error, "P2025")) {
      return {
        success: false,
        message: "Menu tidak ditemukan.",
      };
    }

    return {
      success: false,
      message: "Gagal menghapus menu dan fotonya.",
    };
  }
}
