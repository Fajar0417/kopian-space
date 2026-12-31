"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

type NewsItem = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  image: string | null;
  publishedAt: Date | null;
};

export default function NewsSection({ news }: { news: NewsItem[] }) {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.14 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section className="relative overflow-hidden py-24">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 flex flex-wrap items-end justify-between gap-5"
        >
          <div>
            <p className="eyebrow mb-3">JOURNAL & STORIES</p>
            <h2 className="display text-4xl font-bold sm:text-5xl">
              Stories from{" "}
              <span className="italic text-[#e4b47e]">our space.</span>
            </h2>
            <p className="mt-4 max-w-lg leading-7 text-[#b9a995]">
              Berita, cerita, dan berbagai hal menarik seputar Kopian Space.
            </p>
          </div>

          <Link href="/berita/" className="outline-button">
            Semua Berita <span className="ml-2">↗</span>
          </Link>
        </motion.div>

        {news.length === 0 ? (
          <p className="py-12 text-center text-[#aa9a88]">
            Belum ada berita yang diterbitkan.
          </p>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid gap-6 md:grid-cols-3"
          >
            {news.map((item) => (
              <motion.article
                key={item.id}
                variants={cardVariants}
                whileHover={{ y: -8 }}
                className="group overflow-hidden rounded-2xl border border-[#d59a58]/15 bg-[#211a14]/70 transition-colors duration-500 hover:border-[#d59a58]/50"
              >
                <div className="relative h-60 overflow-hidden bg-[#30251b]">
                  {item.image && (
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                  <span className="absolute left-4 top-4 rounded-full border border-[#e4b47e]/30 bg-black/50 px-3 py-1 text-[10px] font-bold tracking-[.18em] text-[#e4b47e] backdrop-blur-md">
                    KOPIAN SPACE
                  </span>
                </div>

                <div className="p-6">
                  <p className="text-xs text-[#a28d76]">
                    {item.publishedAt
                      ? new Date(item.publishedAt).toLocaleDateString("id-ID", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })
                      : "Berita terbaru"}
                  </p>

                  <h3 className="mt-3 text-xl font-semibold leading-snug text-[#f0e5d6] transition-colors group-hover:text-[#e4b47e]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#aa9a88]">
                    {item.excerpt || "Baca berita terbaru dari Kopian Space."}
                  </p>

                  <Link
                    href={`/berita/${item.slug}/`}
                    className="mt-6 inline-flex items-center text-sm font-semibold text-[#e4b47e]"
                  >
                    Baca Selengkapnya
                    <span className="ml-2 transition-transform group-hover:translate-x-2">
                      →
                    </span>
                  </Link>
                </div>
              </motion.article>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}