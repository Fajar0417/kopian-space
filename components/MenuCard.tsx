
"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  image: string;
  price: string;
  category: string;
  favorite: boolean;
  soldOut?: boolean;
};

export default function MenuCard({
  item,
  index,
}: {
  item: MenuItem;
  index: number;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94, filter: "blur(5px)" }}
      transition={{
        duration: 0.45,
        delay: index * 0.04,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -7 }}
      className="card card-motion group overflow-hidden"
    >
      <div className="photo relative h-56 overflow-hidden bg-[#29221b]">
        {!loaded && (
          <div className="absolute inset-0 z-10 animate-pulse bg-gradient-to-br from-[#30271e] via-[#443527] to-[#241d17]" />
        )}

        {item.image && (
          <motion.img
            layoutId={`menu-image-${item.id}`}
            src={item.image}
            alt={item.name}
            loading="lazy"
            onLoad={() => setLoaded(true)}
            onError={() => setLoaded(true)}
            initial={{ opacity: 0 }}
            animate={{ opacity: loaded ? 1 : 0 }}
            transition={{ duration: 0.6 }}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        )}

        {item.favorite && (
          <span className="absolute left-4 top-4 z-20 rounded-full bg-[#d59a58] px-3 py-1 text-xs font-black text-[#1b120b]">
            Favorit
          </span>
        )}

        {item.soldOut && (
          <span className="absolute right-4 top-4 z-20 rounded-full bg-black/80 px-3 py-1 text-xs font-bold">
            Habis
          </span>
        )}
      </div>

      <div className="p-5">
        <p className="eyebrow">{item.category}</p>
        <h2 className="mt-2 text-xl font-bold">{item.name}</h2>
        <p className="mt-2 min-h-10 text-sm leading-5 text-[#b9a995]">
          {item.description}
        </p>
        <p className="mt-4 font-bold text-[#e5b477]">
          {item.soldOut ? "Sementara habis" : item.price}
        </p>
      </div>
    </motion.article>
  );
}
