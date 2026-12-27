import { NextRequest, NextResponse } from "next/server";
import { createAdminSession, adminCookieName } from "@/lib/admin-auth";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const username = String(body?.username ?? "").trim();
    const password = String(body?.password ?? "");
    const expectedUsername = process.env.ADMIN_USERNAME;
    const expectedPassword = process.env.ADMIN_PASSWORD;

    if (!expectedUsername || !expectedPassword || !process.env.ADMIN_SESSION_SECRET) {
      return NextResponse.json({ message: "Konfigurasi admin belum lengkap. Periksa file .env.local." }, { status: 500 });
    }

    if (username !== expectedUsername || password !== expectedPassword) {
      return NextResponse.json({ message: "Username atau password tidak sesuai." }, { status: 401 });
    }

    const session = createAdminSession(username);
    const response = NextResponse.json({ message: "Login berhasil." });
    response.cookies.set(adminCookieName, session.value, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: session.maxAge
    });
    return response;
  } catch {
    return NextResponse.json({ message: "Permintaan login tidak valid." }, { status: 400 });
  }
}
