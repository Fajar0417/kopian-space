"use client";
import {useMemo,useState} from "react";
import {galleryItems} from "@/data/gallery";
const categories=["Semua","Interior","Coffee","Moments","Events"] as const;
export default function GalleryPage(){
 const [active,setActive]=useState<(typeof categories)[number]>("Semua");
 const filtered=useMemo(()=>active==="Semua"?galleryItems:galleryItems.filter(x=>x.category===active),[active]);
 return <section className="section min-h-screen"><div className="container"><p className="eyebrow mb-3">Cerita dalam gambar</p><h1 className="section-title display text-5xl sm:text-6xl">Galeri Kopian Space.</h1><p className="mt-4 max-w-2xl leading-7 text-[#b9a995]">Jelajahi suasana, racikan kopi, dan berbagai momen di Kopian Space. Galeri ini dapat terus ditambah seiring dokumentasi cafe.</p>
 <div className="my-9 flex flex-wrap gap-2">{categories.map(c=><button key={c} onClick={()=>setActive(c)} className={`rounded-full border px-5 py-2.5 text-sm font-bold transition ${active===c?"border-[#d59a58] bg-[#d59a58] text-[#1b120b]":"glass-chip text-[#e9dece] hover:border-[#d59a58]"}`}>{c}</button>)}</div>
 <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{filtered.map(item=><article className="card card-motion fade-up" key={item.id}><div className="photo relative h-64" style={{backgroundImage:`url('${item.image}')`}}><span className="glass-chip absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-bold">{item.category}</span></div><div className="p-5"><h2 className="text-lg font-bold">{item.title}</h2><p className="mt-2 text-sm leading-6 text-[#b9a995]">{item.description}</p></div></article>)}</div><p className="mt-9 text-xs leading-6 text-[#8f8171]">Foto saat ini adalah foto contoh. Ganti dengan foto asli Kopian Space sebelum dipublikasikan.</p></div></section>
}
