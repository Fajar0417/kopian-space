
import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

function dateLabel(date: Date) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export default async function NewsPage() {
  const newsItems = await prisma.news.findMany({
    where: {
      isPublished: true,
    },
    orderBy: [
      { publishedAt: "desc" },
      { createdAt: "desc" },
    ],
  });

  return (
    <section className="section min-h-screen">
      <div className="container">
        <p className="eyebrow mb-3">Kabar dan cerita</p>

        <h1 className="section-title display text-5xl sm:text-6xl">
          Berita Kopian Space.
        </h1>

        <p className="mt-4 max-w-2xl leading-7 text-[#b9a995]">
          Temukan cerita, informasi terbaru, agenda, dan aktivitas dari Kopian Space.
        </p>

        {newsItems.length > 0 ? (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {newsItems.map((item, index) => {
              const date = item.publishedAt || item.createdAt;

              return (
                <article
                  className={`card card-motion overflow-hidden ${
                    index === 0 ? "md:col-span-2 lg:col-span-2" : ""
                  }`}
                  key={item.id}
                >
                  <div
                    className={`photo bg-cover bg-center ${
                      index === 0 ? "h-72" : "h-56"
                    }`}
                    style={{
                      backgroundImage: item.image
                        ? `url("${item.image}")`
                        : "none",
                    }}
                  />

                  <div className="p-6">
                    <time
                      dateTime={date.toISOString()}
                      className="text-xs text-[#b9a995]"
                    >
                      {dateLabel(date)}
                    </time>

                    <h2 className="mt-3 text-2xl font-bold leading-tight">
                      {item.title}
                    </h2>

                    <p className="mt-3 text-sm leading-6 text-[#b9a995]">
                      {item.excerpt || ""}
                    </p>

                    <Link
                      href={`/berita/${item.slug}/`}
                      className="mt-5 inline-flex text-sm font-bold text-[#e5b477]"
                    >
                      Baca selengkapnya ↗
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <p className="py-16 text-center text-[#b9a995]">
            Belum ada berita yang diterbitkan.
          </p>
        )}
      </div>
    </section>
  );
}
