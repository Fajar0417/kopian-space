import Link from "next/link";
import { menuItems } from "@/data/menu";

const gallery = [
  "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1493857671505-72967e2e2760?auto=format&fit=crop&w=900&q=85"
];

export default function Home() {
  const featured = menuItems.filter((item) => item.favorite).slice(0, 3);
  return (
    <>
      <section className="hero-coffee relative flex min-h-[650px] items-center overflow-hidden bg-cover bg-center" style={{ backgroundImage: "url('/images/hero-kopian-space.webp')" }}>
        <div className="hero-shade absolute inset-0" />
        <div className="container relative z-10 py-24">
          <p className="eyebrow fade-up mb-5">Coffee • Comfort • Connection</p>
          <h1 className="display fade-up fade-up-delay-1 max-w-[620px] text-5xl font-bold leading-[.98] sm:text-7xl">A slow ritual,<br /><span className="italic text-[#e4b47e]">made for your space.</span></h1>
          <p className="fade-up fade-up-delay-2 mt-6 max-w-md text-base leading-7 text-[#e5d8c8]">Nikmati kopi terbaik, suasana nyaman, dan momen berharga di Kopian Space.</p>
          <div className="fade-up fade-up-delay-3 mt-8 flex flex-wrap gap-3">
            <Link className="gold-button" href="/menu/"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10 2v2M14 2v2"/><path d="M4 8h14v7a5 5 0 0 1-5 5h-4a5 5 0 0 1-5-5V8Z"/><path d="M18 10h1a3 3 0 1 1 0 6h-2"/><path d="M2 22h20"/></svg>Lihat Menu</Link>
            <a className="outline-button" href="https://www.google.com/maps/search/?api=1&query=Kopian+Space+Kawali+Ciamis" target="_blank" rel="noreferrer">⌖ Temukan Lokasi</a>
          </div>
          <p className="glass-chip mt-7 inline-flex rounded-full px-4 py-2 text-sm text-[#e6d6c3]">◷ &nbsp; Setiap hari · 09.00–23.00</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="mb-9 flex items-end justify-between gap-4">
            <div><p className="eyebrow mb-3">Pilihan dari kami</p><h2 className="section-title">Menu Favorit</h2></div>
            <Link href="/menu/" className="hidden text-sm font-bold text-[#d59a58] sm:block">Lihat semua menu ↗</Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((item) => (
              <article className="card card-motion" key={item.id}>
                <div className="photo photo-zoom h-56" style={{ backgroundImage: `url('${item.image}')` }} />
                <div className="p-5"><p className="text-xs font-bold uppercase tracking-widest text-[#d59a58]">Favorit</p><h3 className="mt-2 text-xl font-bold">{item.name}</h3><p className="mt-2 text-sm text-[#b9a995]">{item.description}</p><p className="mt-4 font-bold">{item.price}</p></div>
              </article>
            ))}
          </div>
          <div className="mt-7 sm:hidden"><Link href="/menu/" className="outline-button">Lihat semua menu ↗</Link></div>
        </div>
      </section>


      <section className="border-y border-white/10 bg-[#17130f] py-20"><div className="container grid items-center gap-10 md:grid-cols-2"><div className="grid grid-cols-2 gap-3"><div className="photo h-56 rounded-xl" style={{backgroundImage:"url('https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=900&q=85')"}}/><div className="photo mt-8 h-56 rounded-xl" style={{backgroundImage:"url('https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=85')"}}/></div><div><p className="eyebrow mb-3">Cerita kami</p><h2 className="section-title">Lebih dari sekadar tempat ngopi.</h2><p className="mt-5 leading-7 text-[#c5b6a4]">Kenali perjalanan, cerita, dan sosok di balik Kopian Space.</p><Link href="/tentang/" className="gold-button mt-6">Tentang Kami ↗</Link></div></div></section>
      <section className="section"><div className="container"><div className="mb-8 flex items-end justify-between gap-4"><div><p className="eyebrow mb-3">Lihat suasananya</p><h2 className="section-title">Galeri Kopian Space</h2></div><Link href="/galeri/" className="hidden text-sm font-bold text-[#d59a58] sm:block">Lihat semua galeri ↗</Link></div><div className="grid gap-3 sm:grid-cols-3">{["https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=900&q=85","https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85","https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=85"].map((src,i)=><div key={src} className="photo h-64 rounded-xl border border-white/10" style={{backgroundImage:`url('${src}')`}} aria-label={`Foto galeri ${i+1}`}/>)}</div><div className="mt-6 sm:hidden"><Link href="/galeri/" className="outline-button">Lihat semua galeri ↗</Link></div></div></section>
      <section className="border-y border-white/10 bg-[#17130f] py-20"><div className="container"><div className="mb-8 flex items-end justify-between gap-4"><div><p className="eyebrow mb-3">Kabar terbaru</p><h2 className="section-title">Cerita dari Kopian Space</h2></div><Link href="/berita/" className="hidden text-sm font-bold text-[#d59a58] sm:block">Semua berita ↗</Link></div><div className="grid gap-5 md:grid-cols-3"><article className="card card-motion"><div className="photo h-44" style={{backgroundImage:"url('https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=900&q=85')"}}/><div className="p-5"><p className="eyebrow">Cerita</p><h3 className="mt-2 text-lg font-bold">Mengenal Kopian Space</h3><Link href="/berita/" className="mt-4 inline-block text-sm font-bold text-[#e5b477]">Baca berita ↗</Link></div></article><article className="card card-motion"><div className="photo h-44" style={{backgroundImage:"url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85')"}}/><div className="p-5"><p className="eyebrow">Lifestyle</p><h3 className="mt-2 text-lg font-bold">Menemani Hari dengan Kopi</h3><Link href="/berita/" className="mt-4 inline-block text-sm font-bold text-[#e5b477]">Baca berita ↗</Link></div></article><article className="card card-motion"><div className="photo h-44" style={{backgroundImage:"url('https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=85')"}}/><div className="p-5"><p className="eyebrow">Aktivitas</p><h3 className="mt-2 text-lg font-bold">Suasana dan Ruang Kami</h3><Link href="/berita/" className="mt-4 inline-block text-sm font-bold text-[#e5b477]">Baca berita ↗</Link></div></article></div><div className="mt-6 sm:hidden"><Link href="/berita/" className="outline-button">Semua berita ↗</Link></div></div></section>

      <section id="lokasi" className="border-t border-white/10 bg-[#17130f] py-20">
        <div className="container grid gap-10 md:grid-cols-2 md:items-center">
          <div><p className="eyebrow mb-3">Kunjungi kami</p><h2 className="section-title">Lokasi & Kontak</h2><p className="mt-5 max-w-md leading-7 text-[#c5b6a4]">Temukan Kopian Space di Kawali, Ciamis. Buka petunjuk arah atau hubungi kami melalui WhatsApp.</p><p className="mt-5 text-sm text-[#e6d6c3]">Jam operasional awal: setiap hari, 09.00–23.00.</p><div className="mt-7 flex flex-wrap gap-3"><a className="gold-button" href="https://wa.me/6282260276446" target="_blank" rel="noreferrer">☏ Chat WhatsApp</a><a className="outline-button" href="https://www.google.com/maps/search/?api=1&query=Kopian+Space+Kawali+Ciamis" target="_blank" rel="noreferrer">⌖ Google Maps</a></div><p className="mt-4 text-xs text-[#958574]">Nomor dan jam buka diambil dari data awal dokumen; konfirmasikan kepada pemilik sebelum website dirilis.</p></div>
          <a href="https://www.google.com/maps/search/?api=1&query=Kopian+Space+Kawali+Ciamis" target="_blank" rel="noreferrer" className="glass-panel glow-pulse flex min-h-[270px] items-center justify-center rounded-2xl text-center"><div><div className="text-5xl text-[#d59a58]">⌖</div><p className="mt-3 font-bold">Buka lokasi di Google Maps</p><p className="mt-1 text-sm text-[#b9a995]">Kopian Space · Kawali, Ciamis</p></div></a>
        </div>
      </section>
    </>
  );
}
