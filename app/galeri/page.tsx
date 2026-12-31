
import { prisma } from "@/lib/prisma";
import GalleryListing from "@/components/GalleryListing";

export const dynamic = "force-dynamic";

export default async function GalleryPage() {
  const gallery = await prisma.gallery.findMany({
    where: {
      isPublished: true,
    },
    orderBy: {
      createdAt: "desc",
    },
    select: {
      id: true,
      title: true,
      description: true,
      image: true,
      category: true,
    },
  });

  const formattedGallery = gallery.map((item) => ({
    id: item.id,
    title: item.title,
    description: item.description || "",
    image: item.image,
    category: item.category || "",
  }));

  return (
    <section className="section min-h-screen">
      <div className="container">
        <p className="eyebrow mb-3">Cerita dalam gambar</p>

        <h1 className="section-title display text-5xl sm:text-6xl">
          Galeri Kopian Space.
        </h1>

        <p className="mt-4 max-w-2xl leading-7 text-[#b9a995]">
          Jelajahi suasana, racikan kopi, dan berbagai momen di Kopian Space.
          Galeri ini dapat terus ditambah seiring dokumentasi cafe.
        </p>

        <GalleryListing gallery={formattedGallery} />
      </div>
    </section>
  );
}
