
"use server";

import { prisma } from "@/lib/prisma";
import { del } from "@vercel/blob";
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

function getNewsData(formData: FormData) {
  return {
    title: String(formData.get("title") || "").trim(),
    excerpt: String(formData.get("excerpt") || "").trim(),
    content: String(formData.get("content") || "").trim(),
    image: String(formData.get("image") || "").trim(),
    isPublished: formData.get("isPublished") === "on",
  };
}

function revalidateNews() {
  revalidatePath("/admin/berita");
  revalidatePath("/berita");
  revalidatePath("/");
}

function isPrismaError(error: unknown, code: string) {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === code
  );
}

export async function createNews(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const data = getNewsData(formData);

  if (!data.title || !data.content) {
    return {
      success: false,
      message: "Judul dan isi berita wajib diisi.",
    };
  }

  const slug = createSlug(data.title);

  if (!slug) {
    return {
      success: false,
      message: "Judul berita tidak valid.",
    };
  }

  try {
    await prisma.news.create({
      data: {
        title: data.title,
        slug,
        excerpt: data.excerpt || null,
        content: data.content,
        image: data.image || null,
        isPublished: data.isPublished,
        publishedAt: data.isPublished ? new Date() : null,
      },
    });

    revalidateNews();

    return {
      success: true,
      message: "Berita berhasil ditambahkan.",
    };
  } catch (error) {
    console.error("CREATE NEWS ERROR:", error);

    if (isPrismaError(error, "P2002")) {
      return {
        success: false,
        message: "Judul berita sudah digunakan. Coba judul lain.",
      };
    }

    return {
      success: false,
      message: "Gagal menambahkan berita.",
    };
  }
}

export async function updateNews(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const id = String(formData.get("id") || "").trim();
  const data = getNewsData(formData);

  if (!id || !data.title || !data.content) {
    return {
      success: false,
      message: "Data berita belum lengkap.",
    };
  }

  const slug = createSlug(data.title);

  if (!slug) {
    return {
      success: false,
      message: "Judul berita tidak valid.",
    };
  }

  try {
    const oldNews = await prisma.news.findUnique({
      where: { id },
      select: {
        image: true,
        isPublished: true,
        publishedAt: true,
      },
    });

    if (!oldNews) {
      return {
        success: false,
        message: "Berita tidak ditemukan.",
      };
    }

    const updatedNews = await prisma.news.update({
      where: { id },
      data: {
        title: data.title,
        slug,
        excerpt: data.excerpt || null,
        content: data.content,
        image: data.image || null,
        isPublished: data.isPublished,
        publishedAt: data.isPublished
          ? oldNews.publishedAt || new Date()
          : null,
      },
    });

    if (oldNews.image && oldNews.image !== data.image) {
      try {
        await del(oldNews.image);
      } catch (blobError) {
        console.error("DELETE OLD NEWS IMAGE ERROR:", blobError);
      }
    }

    revalidateNews();

    return {
      success: true,
      message: "Berita berhasil diperbarui.",
    };
  } catch (error) {
    console.error("UPDATE NEWS ERROR:", error);

    if (isPrismaError(error, "P2002")) {
      return {
        success: false,
        message: "Slug berita sudah digunakan.",
      };
    }

    return {
      success: false,
      message: "Gagal memperbarui berita.",
    };
  }
}

export async function deleteNews(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const id = String(formData.get("id") || "").trim();

  if (!id) {
    return {
      success: false,
      message: "ID berita tidak valid.",
    };
  }

  try {
    const news = await prisma.news.findUnique({
      where: { id },
      select: { image: true },
    });

    if (!news) {
      return {
        success: false,
        message: "Berita tidak ditemukan.",
      };
    }

    if (news.image) {
      await del(news.image);
    }

    await prisma.news.delete({
      where: { id },
    });

    revalidateNews();

    return {
      success: true,
      message: "Berita dan fotonya berhasil dihapus.",
    };
  } catch (error) {
    console.error("DELETE NEWS ERROR:", error);

    return {
      success: false,
      message: "Gagal menghapus berita.",
    };
  }
}
