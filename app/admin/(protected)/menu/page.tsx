import { prisma } from "@/lib/prisma";
import MenuListing from "@/components/MenuListing";

export const dynamic = "force-dynamic";

export default async function MenuPage() {
  const menus = await prisma.menu.findMany({
    where: {
      isPublished: true,
    },
    include: {
      category: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  const formattedMenus = menus.map((item) => ({
    id: item.id,
    name: item.name,
    description: item.description || "",
    image: item.image || "",
    price: new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(Number(item.price)),
    category: item.category.name,
    favorite: item.isFeatured,
  }));

  return (
    <section className="section min-h-screen">
      <div className="container">
        <div>
          <p className="eyebrow mb-3">Menu Kopian Space</p>
          <h1 className="section-title display text-5xl sm:text-6xl">
            Temukan favoritmu.
          </h1>
          <p className="mt-4 max-w-xl leading-7 text-[#b9a995]">
            Pilih minuman dan makanan untuk menemani waktu jeda. Halaman ini
            dapat dibuka langsung melalui QR Code di meja.
          </p>
        </div>

        <MenuListing menus={formattedMenus} />
      </div>
    </section>
  );
}
