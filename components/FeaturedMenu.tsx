
"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

type MenuItem = {
  id: string;
  name: string;
  description: string;
  image: string;
  price: string;
};

function MenuCard({
  item,
  index,
}: {
  item: MenuItem;
  index: number;
}) {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 35, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.65,
        delay: index * 0.04,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -9, transition: { duration: 0.3 } }}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#1c1814] shadow-lg shadow-black/20"
    >
      <Link href="/menu/" className="block">
        <div className="relative h-56 overflow-hidden bg-[#29221b]">
          {!imageLoaded && (
            <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#30271e] via-[#443527] to-[#241d17]">
              <div className="absolute inset-x-8 bottom-8 h-3 rounded-full bg-white/5" />
              <div className="absolute inset-x-8 bottom-14 h-3 w-1/2 rounded-full bg-white/5" />
            </div>
          )}

          {item.image && (
            <motion.img
              layoutId={`menu-image-${item.id}`}
              src={item.image}
              alt={item.name}
              loading="lazy"
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageLoaded(true)}
              initial={{ scale: 1.12, opacity: 0 }}
              animate={{
                scale: imageLoaded ? 1 : 1.12,
                opacity: imageLoaded ? 1 : 0,
              }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

          <span className="absolute left-4 top-4 rounded-full border border-[#d59a58]/30 bg-black/50 px-3 py-1 text-[10px] font-bold uppercase tracking-[.2em] text-[#e4b47e] backdrop-blur-md">
            ✦ Pilihan Favorit
          </span>

          <span className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-3 items-center justify-center rounded-full border border-white/20 bg-black/40 text-lg text-[#e4b47e] opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            ↗
          </span>
        </div>

        <div className="p-5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-xl font-bold text-[#f0e5d7] transition-colors duration-300 group-hover:text-[#e4b47e]">
              {item.name}
            </h3>

            <span className="mt-1 text-xs text-[#d59a58]">✦</span>
          </div>

          <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-6 text-[#b9a995]">
            {item.description}
          </p>

          <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
            <span className="text-xs uppercase tracking-widest text-[#8d7c68]">
              Kopian Space
            </span>

            <span className="font-bold text-[#e4b47e]">
              {item.price}
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

export default function FeaturedMenu({
  menus,
}: {
  menus: MenuItem[];
}) {
  if (menus.length === 0) {
    return (
      <p className="py-12 text-center text-[#aa9a88]">
        Belum ada menu favorit yang diterbitkan.
      </p>
    );
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {menus.map((item, index) => (
        <MenuCard key={item.id} item={item} index={index} />
      ))}
    </div>
  );
}
