
"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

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

// TAMBAH KATEGORI
export async function createCategory(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const name = String(formData.get("name") ?? "").trim();

  if (!name) {
    return { success: false, message: "Nama kategori wajib diisi." };
  }

  const slug = createSlug(name);

  if (!slug) {
    return { success: false, message: "Nama kategori tidak valid." };
  }

  try {
    await prisma.category.create({
      data: { name, slug },
    });

    revalidatePath("/admin/kategori");

    return {
      success: true,
      message: "Kategori berhasil ditambahkan.",
    };
  } catch (error) {
    if (
      error &&
      typeof error === "object" &&
      "code" in error &&
      error.code === "P2002"
    ) {
      return {
        success: false,
        message: "Kategori sudah tersedia.",
      };
    }

    return {
      success: false,
      message: "Gagal menambahkan kategori. Silakan coba lagi.",
    };
  }
}

// EDIT KATEGORI
export async function updateCategory(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const id = String(formData.get("id") ?? "").trim();
  const name = String(formData.get("name") ?? "").trim();

  if (!id || !name) {
    return {
      success: false,
      message: "Data kategori tidak valid.",
    };
  }

  const slug = createSlug(name);

  if (!slug) {
    return {
      success: false,
      message: "Nama kategori tidak valid.",
    };
  }

  try {
    await prisma.category.update({
      where: { id },
      data: { name, slug },
    });

    revalidatePath("/admin/kategori");

    return {
      success: true,
      message: "Kategori berhasil diperbarui.",
    };
  } catch (error) {
    if (
      error &&
      typeof error === "object" &&
      "code" in error
    ) {
      if (error.code === "P2002") {
        return {
          success: false,
          message: "Nama kategori sudah digunakan.",
        };
      }

      if (error.code === "P2025") {
        return {
          success: false,
          message: "Kategori tidak ditemukan.",
        };
      }
    }

    return {
      success: false,
      message: "Gagal memperbarui kategori.",
    };
  }
}

// HAPUS KATEGORI
export async function deleteCategory(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const id = String(formData.get("id") ?? "").trim();

  if (!id) {
    return {
      success: false,
      message: "ID kategori tidak valid.",
    };
  }

  const category = await prisma.category.findUnique({
    where: { id },
    select: {
      id: true,
      _count: {
        select: { menus: true },
      },
    },
  });

  if (!category) {
    return {
      success: false,
      message: "Kategori tidak ditemukan.",
    };
  }

  const menuCount = category._count.menus;

  if (menuCount > 0) {
    return {
      success: false,
      message: `Kategori tidak dapat dihapus karena masih digunakan oleh ${menuCount} menu. Pindahkan menu ke kategori lain terlebih dahulu.`,
    };
  }

  try {
    await prisma.category.delete({
      where: { id },
    });

    revalidatePath("/admin/kategori");

    return {
      success: true,
      message: "Kategori berhasil dihapus.",
    };
  } catch (error) {
    if (
      error &&
      typeof error === "object" &&
      "code" in error &&
      error.code === "P2003"
    ) {
      return {
        success: false,
        message: "Kategori masih digunakan oleh menu.",
      };
    }

    return {
      success: false,
      message: "Gagal menghapus kategori.",
    };
  }
}
