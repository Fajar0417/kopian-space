
import Link from "next/link";
import FeaturedMenu from "@/components/FeaturedMenu";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import GallerySection from "@/components/GallerySection";
import NewsSection from "@/components/NewsSection";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function Home() {
  const menus = await prisma.menu.findMany({
  where: {
    isPublished: true,
    isFeatured: true,
  },
  orderBy: {
    createdAt: "desc",
  },
  take: 3,
  select: {
    id: true,
    name: true,
    description: true,
    price: true,
    image: true,
  },
});

const featuredMenus = menus.map((item) => ({
  id: item.id,
  name: item.name,
  description: item.description || "",
  image: item.image || "",
  price: new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(item.price)),
}));
  const news = await prisma.news.findMany({
    where: {
      isPublished: true,
    },
    orderBy: {
      publishedAt: "desc",
    },
    take: 3,
    select: {
      id: true,
      title: true,
      slug: true,
      excerpt: true,
      image: true,
      publishedAt: true,
    },
  });
  const gallery = await prisma.gallery.findMany({
  where: {
    isPublished: true,
  },
  orderBy: {
    createdAt: "desc",
  },
  take: 3,
  select: {
    id: true,
    title: true,
    description: true,
    image: true,
    category: true,
  },
});

  return (
    <>
      <HeroSection />

      {/* Featured Menu */}
      <section className="section">
        <div className="container">
          <div className="mb-9 flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow mb-3">Pilihan dari kami</p>
              <h2 className="section-title">Menu Favorit</h2>
            </div>

            <Link
              href="/menu/"
              className="hidden text-sm font-bold text-[#d59a58] sm:block"
            >
              Lihat semua menu ↗
            </Link>
          </div>

        <FeaturedMenu menus={featuredMenus} />

          <div className="mt-7 sm:hidden">
            <Link href="/menu/" className="outline-button">
              Lihat semua menu ↗
            </Link>
          </div>
        </div>
      </section>

      {/* About */}
      <AboutSection />

      {/* Gallery */}
     <GallerySection gallery={gallery} />

      {/* Dynamic News */}
      <NewsSection news={news} />

      {/* Location */}
      <section
        id="lokasi"
        className="border-t border-white/10 bg-[#17130f] py-20"
      >
        <div className="container grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="eyebrow mb-3">Kunjungi kami</p>
            <h2 className="section-title">Lokasi & Kontak</h2>

            <p className="mt-5 max-w-md leading-7 text-[#c5b6a4]">
              Temukan Kopian Space di Kawali, Ciamis. Buka petunjuk arah
              atau hubungi kami melalui WhatsApp.
            </p>

            <p className="mt-5 text-sm text-[#e6d6c3]">
              Jam operasional awal: setiap hari, 09.00–23.00.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                className="gold-button"
                href="https://wa.me/6282260276446"
                target="_blank"
                rel="noreferrer"
              >
                ☏ Chat WhatsApp
              </a>

              <a
                className="outline-button"
                href="https://www.google.com/maps/search/?api=1&query=Kopian+Space+Kawali+Ciamis"
                target="_blank"
                rel="noreferrer"
              >
                ⌖ Google Maps
              </a>
            </div>

            <p className="mt-4 text-xs text-[#958574]">
              Nomor dan jam buka diambil dari data awal dokumen;
              konfirmasikan kepada pemilik sebelum website dirilis.
            </p>
          </div>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Kopian+Space+Kawali+Ciamis"
            target="_blank"
            rel="noreferrer"
            className="glass-panel glow-pulse flex min-h-[270px] items-center justify-center rounded-2xl text-center"
          >
            <div>
              <div className="text-5xl text-[#d59a58]">⌖</div>
              <p className="mt-3 font-bold">
                Buka lokasi di Google Maps
              </p>
              <p className="mt-1 text-sm text-[#b9a995]">
                Kopian Space · Kawali, Ciamis
              </p>
            </div>
          </a>
        </div>
      </section>
    </>
  );
}
