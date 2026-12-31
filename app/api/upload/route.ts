
import {
  handleUpload,
  type HandleUploadBody,
} from "@vercel/blob/client";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as HandleUploadBody;

    const response = await handleUpload({
      body,
      request,

      onBeforeGenerateToken: async (pathname) => {
        // Pastikan hanya admin yang login bisa upload.
        if (!(await isAdminAuthenticated())) {
          throw new Error("Unauthorized: Silakan login sebagai admin.");
        }

        // Batasi lokasi penyimpanan gambar.
       const allowedPath = /^(menu|galeri|berita)\/[a-zA-Z0-9._-]+$/;

console.log("UPLOAD PATHNAME:", JSON.stringify(pathname));
console.log("PATH VALID:", allowedPath.test(pathname));

if (!allowedPath.test(pathname)) {
  throw new Error(
    `Lokasi upload tidak diizinkan: ${pathname}`
  );
}

        if (!allowedPath.test(pathname)) {
          throw new Error("Lokasi upload tidak diizinkan.");
        }

        return {
          allowedContentTypes: [
            "image/jpeg",
            "image/png",
            "image/webp",
          ],
          maximumSizeInBytes: 5 * 1024 * 1024,
          addRandomSuffix: true,
        };
      },

    
    });

    return NextResponse.json(response);
  } catch (error) {
    console.error("Upload error:", error);

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Gagal mengunggah gambar.",
      },
      { status: 400 }
    );
  }
}
