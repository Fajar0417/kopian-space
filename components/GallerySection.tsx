
"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

type GalleryItem = {
  id: string;
  title: string;
  description: string | null;
  image: string;
  category: string | null;
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function GallerySection({
  gallery,
}: {
  gallery: GalleryItem[];
}) {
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
            <p className="eyebrow mb-3">THE SPACE</p>
            <h2 className="display text-4xl font-bold sm:text-5xl">
              Moments at{" "}
              <span className="italic text-[#e4b47e]">
                Kopian Space.
              </span>
            </h2>
            <p className="mt-4 max-w-lg leading-7 text-[#b9a995]">
              Setiap sudut punya cerita, setiap momen punya kesan.
            </p>
          </div>

          <Link href="/galeri/" className="outline-button">
            Lihat Semua Foto <span className="ml-2">↗</span>
          </Link>
        </motion.div>

        {gallery.length === 0 ? (
          <p className="py-12 text-center text-[#aa9a88]">
            Belum ada foto yang diterbitkan.
          </p>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid gap-5 md:grid-cols-3"
          >
            {gallery.map((item, index) => (
              <motion.div
                key={item.id}
                variants={cardVariants}
                whileHover={{ y: -8 }}
                className={`group relative overflow-hidden rounded-2xl border border-[#d59a58]/15 ${
                  index === 1 ? "md:translate-y-8" : ""
                }`}
              >
                <div className="relative h-[340px] overflow-hidden bg-[#30251b]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

                  <div className="absolute bottom-0 left-0 right-0 p-6 transition-transform duration-500 group-hover:-translate-y-1">
                    <p className="text-xs font-semibold uppercase tracking-[.25em] text-[#e4b47e]">
                      {item.category || "Kopian Space"}
                    </p>

                    <h3 className="mt-2 text-xl font-semibold text-white">
                      {item.title}
                    </h3>

                    {item.description && (
                      <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#e5d8c8]">
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
