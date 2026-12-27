"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginForm() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.message || "Login gagal.");
        return;
      }
      router.replace("/admin");
      router.refresh();
    } catch {
      setError("Tidak dapat terhubung ke server. Coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="admin-login-page">
      <div className="admin-login-glow login-glow-a" />
      <div className="admin-login-glow login-glow-b" />
      <section className="admin-login-card">
        <a href="/" className="admin-login-brand">
          <span className="admin-brand-mark">K</span>
          <span><strong>KOPIAN SPACE</strong><small>ADMIN CONTROL CENTER</small></span>
        </a>
        <div className="admin-login-heading">
          <span className="admin-eyebrow"><span /> SECURE ACCESS</span>
          <h1>Welcome<br /><em>back.</em></h1>
          <p>Masuk untuk mengelola konten dan informasi Kopian Space.</p>
        </div>
        <form onSubmit={handleSubmit} className="admin-login-form">
          <label htmlFor="admin-username">USERNAME</label>
          <input id="admin-username" autoComplete="username" value={username}
            onChange={(e) => setUsername(e.target.value)} placeholder="Masukkan username" required />
          <label htmlFor="admin-password">PASSWORD</label>
          <input id="admin-password" type="password" autoComplete="current-password" value={password}
            onChange={(e) => setPassword(e.target.value)} placeholder="Masukkan password" required />
          {error && <div className="admin-login-error" role="alert">{error}</div>}
          <button type="submit" disabled={loading}>{loading ? "MEMERIKSA..." : "SIGN IN"} <span>↗</span></button>
        </form>
        <div className="admin-login-foot"><span><i /> ENCRYPTED SESSION</span><a href="/">Kembali ke website ↗</a></div>
      </section>
      <p className="admin-login-copyright">© 2026 KOPIAN SPACE · ALL RIGHTS RESERVED</p>
    </main>
  );
}
