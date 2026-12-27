"use client";

import { useMemo, useState } from "react";
import { menuItems } from "@/data/menu";

const categories = ["Semua", "Coffee", "Non Coffee", "Food"] as const;

export default function MenuPage() {
  const [active, setActive] = useState<(typeof categories)[number]>("Semua");
  const filtered = useMemo(() => active === "Semua" ? menuItems : menuItems.filter((item) => item.category === active), [active]);
  return (
    <section className="section min-h-screen">
      <div className="container">
        <p className="eyebrow mb-3">Menu Kopian Space</p>
        <h1 className="section-title display text-5xl sm:text-6xl">Temukan favoritmu.</h1>
        <p className="mt-4 max-w-xl leading-7 text-[#b9a995]">Pilih minuman dan makanan untuk menemani waktu jeda. Halaman ini dapat dibuka langsung melalui QR Code di meja.</p>
        <div className="my-9 flex flex-wrap gap-2">{categories.map((category) => <button key={category} onClick={() => setActive(category)} className={`rounded-full border px-5 py-2.5 text-sm font-bold transition ${active === category ? "border-[#d59a58] bg-[#d59a58] text-[#1b120b]" : "border-white/20 text-[#e9dece] hover:border-[#d59a58]"}`}>{category}</button>)}</div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => <article className="card card-motion fade-up" key={item.id}>
            <div className="photo relative h-56" style={{ backgroundImage: `url('${item.image}')` }}>
              {item.favorite && <span className="absolute left-4 top-4 rounded-full bg-[#d59a58] px-3 py-1 text-xs font-black text-[#1b120b]">Favorit</span>}
              {item.soldOut && <span className="absolute right-4 top-4 rounded-full bg-black/80 px-3 py-1 text-xs font-bold">Habis</span>}
            </div>
            <div className="p-5"><p className="eyebrow">{item.category}</p><h2 className="mt-2 text-xl font-bold">{item.name}</h2><p className="mt-2 min-h-10 text-sm leading-5 text-[#b9a995]">{item.description}</p><p className="mt-4 font-bold text-[#e5b477]">{item.soldOut ? "Sementara habis" : item.price}</p></div>
          </article>)}
        </div>
        <p className="mt-10 text-xs leading-6 text-[#8f8171]">Daftar menu, foto, harga, dan status ketersediaan pada project ini masih berupa data contoh. Mohon ganti dengan data resmi sebelum dipublikasikan.</p>
      </div>
    </section>
  );
}
