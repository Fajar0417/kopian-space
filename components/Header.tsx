
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const navItems = [
  { label: "Beranda", href: "/" },
  { label: "Menu", href: "/menu/" },
  { label: "Galeri", href: "/galeri/" },
  { label: "Tentang Kami", href: "/tentang/" },
  { label: "Berita", href: "/berita/" },
  { label: "Lokasi", href: "/#lokasi" },
];

const sidebarVariants = {
  hidden: { x: "100%" },
  visible: {
    x: 0,
    transition: {
      type: "spring" as const,
      stiffness: 260,
      damping: 28,
      staggerChildren: 0.07,
      delayChildren: 0.12,
    },
  },
  exit: {
    x: "100%",
    transition: { duration: 0.3, ease: "easeInOut" as const },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: 25 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, ease: "easeOut" as const },
  },
};

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href === "/#lokasi") return false;

  return pathname === href.replace(/\/$/, "") || pathname.startsWith(href);
}

export default function Header() {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      <header className="glass-nav sticky top-0 z-50">
        <div className="container flex min-h-[76px] items-center justify-between gap-4">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-3"
            aria-label="Kopian Space - Beranda"
          >
            <img
              src="/images/kopian-mark.png"
              alt="Logo K"
              className="h-11 w-11 object-contain"
            />
            <span className="font-black tracking-[.12em]">
              KOPIAN <span className="text-[#d59a58]">SPACE</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-6 text-sm text-[#e9dece] lg:flex">
            {navItems.map((item) => {
              const active = isActive(pathname, item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-2 transition-colors duration-300 hover:text-[#e5b477] ${
                    active ? "text-[#e5b477]" : ""
                  }`}
                >
                  {item.label}

                  {active && (
                    <motion.span
                      layoutId="active-nav-indicator"
                      className="absolute -bottom-1 left-0 h-[2px] w-full rounded-full bg-[#d59a58] shadow-[0_0_10px_#d59a58]"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            {/* Desktop Login Admin */}
            <Link
              href="/admin/login"
              className="hidden shrink-0 items-center gap-2 rounded-full border border-[#d59a58]/40 px-4 py-2.5 text-sm font-bold text-[#e5b477] transition-all duration-300 hover:border-[#d59a58] hover:bg-[#d59a58]/10 lg:inline-flex"
            >
              <span>♙</span>
              Login Admin
            </Link>

            <a
              className="gold-button shrink-0 !hidden lg:!inline-flex"
              href="https://wa.me/6282260276446"
              target="_blank"
              rel="noreferrer"
            >
              ☏ Chat WhatsApp
            </a>

            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#d59a58]/40 text-xl text-[#e9dece] lg:hidden"
              aria-label="Buka menu"
            >
              ☰
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              onClick={() => setSidebarOpen(false)}
            />

            <motion.aside
              className="fixed right-0 top-0 z-[70] flex h-dvh w-[min(85%,340px)] flex-col border-l border-[#d59a58]/20 bg-[#17130f]/95 p-6 shadow-2xl backdrop-blur-xl lg:hidden"
              variants={sidebarVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <motion.div
                variants={itemVariants}
                className="mb-10 flex items-center justify-between"
              >
                <Link
                  href="/"
                  onClick={() => setSidebarOpen(false)}
                  className="flex items-center gap-3"
                >
                  <img
                    src="/images/kopian-mark.png"
                    alt="Logo K"
                    className="h-10 w-10 object-contain"
                  />
                  <span className="font-black tracking-[.12em] text-[#e9dece]">
                    KOPIAN <span className="text-[#d59a58]">SPACE</span>
                  </span>
                </Link>

                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-xl text-[#e9dece]"
                  aria-label="Tutup menu"
                >
                  ×
                </button>
              </motion.div>

              <motion.p
                variants={itemVariants}
                className="mb-4 text-[10px] font-bold tracking-[.3em] text-[#d59a58]"
              >
                NAVIGATION
              </motion.p>

              <nav className="flex flex-col gap-2">
                {navItems.map((item) => {
                  const active = isActive(pathname, item.href);

                  return (
                    <motion.div key={item.href} variants={itemVariants}>
                      <Link
                        href={item.href}
                        onClick={() => setSidebarOpen(false)}
                        className={`flex items-center justify-between rounded-xl border px-4 py-3 text-sm transition-all duration-300 ${
                          active
                            ? "border-[#d59a58]/40 bg-[#d59a58]/10 text-[#e5b477]"
                            : "border-transparent text-[#e9dece] hover:border-[#d59a58]/30 hover:bg-[#d59a58]/10 hover:text-[#d59a58]"
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className="text-[#d59a58]">↗</span>
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <motion.div
                variants={itemVariants}
                className="mt-auto border-t border-white/10 pt-6"
              >
                {/* Mobile Login Admin */}
                <Link
                  href="/admin/login"
                  onClick={() => setSidebarOpen(false)}
                  className="mb-3 flex w-full items-center justify-center gap-2 rounded-full border border-[#d59a58]/40 px-4 py-3 text-sm font-bold text-[#e5b477] transition-all hover:bg-[#d59a58]/10"
                >
                  <span>♙</span>
                  Login Admin
                </Link>

                <a
                  href="https://wa.me/6282260276446"
                  target="_blank"
                  rel="noreferrer"
                  className="gold-button flex w-full justify-center"
                >
                  ☏ Chat WhatsApp
                </a>

                <p className="mt-5 text-center text-[10px] tracking-[.2em] text-[#8d7c68]">
                  KOPIAN SPACE · COFFEE & SPACE
                </p>
              </motion.div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
