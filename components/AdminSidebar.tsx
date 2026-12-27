
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Overview", href: "/admin", icon: "◫" },
  { label: "Menu", href: "/admin/menu", icon: "☷", soon: true },
  { label: "Kategori", href: "/admin/kategori", icon: "▦" },
  { label: "Galeri", href: "/admin/galeri", icon: "▧", soon: true },
  { label: "Berita", href: "/admin/berita", icon: "▤", soon: true },
  { label: "Tentang Kami", href: "/admin/tentang", icon: "◇", soon: true },
  { label: "Pengaturan", href: "/admin/pengaturan", icon: "⚙", soon: true }
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="admin-sidebar">
      <Link href="/admin" className="admin-brand">
        <span className="admin-brand-mark">K</span>
        <span>
          <strong>KOPIAN SPACE</strong>
          <small>CONTROL CENTER</small>
        </span>
      </Link>

      <div className="admin-nav-label">WORKSPACE</div>

      <nav className="admin-nav">
        {navItems.map((item) => {
          const active =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname === item.href ||
                pathname.startsWith(`${item.href}/`);

          return item.soon ? (
            <div
              className="admin-nav-item admin-nav-disabled"
              key={item.href}
              title="Akan dibuat pada tahap berikutnya"
            >
              <span className="admin-nav-icon">{item.icon}</span>
              <span>{item.label}</span>
              <small>SOON</small>
            </div>
          ) : (
            <Link
              href={item.href}
              className={`admin-nav-item ${active ? "active" : ""}`}
              key={item.href}
            >
              <span className="admin-nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="admin-sidebar-bottom">
        <div className="admin-status">
          <span className="admin-status-dot" /> Website preview
        </div>
        <Link href="/" className="admin-back-link">
          ↗ Kembali ke website
        </Link>
      </div>
    </aside>
  );
}
