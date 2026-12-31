
"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MenuCard, { type MenuItem } from "@/components/MenuCard";

const categories = ["Semua", "Coffee", "Non Coffee", "Food"] as const;

export default function MenuListing({ menus }: { menus: MenuItem[] }) {
  const [active, setActive] =
    useState<(typeof categories)[number]>("Semua");

  const filtered = useMemo(
    () =>
      active === "Semua"
        ? menus
        : menus.filter((item) => item.category === active),
    [active, menus]
  );

  return (
    <>
      <div className="my-9 flex flex-wrap gap-2">
        {categories.map((category) => (
          <motion.button
            key={category}
            whileTap={{ scale: 0.94 }}
            onClick={() => setActive(category)}
            className={`rounded-full border px-5 py-2.5 text-sm font-bold transition ${
              active === category
                ? "border-[#d59a58] bg-[#d59a58] text-[#1b120b]"
                : "border-white/20 text-[#e9dece] hover:border-[#d59a58]"
            }`}
          >
            {category}
          </motion.button>
        ))}
      </div>

      {filtered.length > 0 ? (
        <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, index) => (
              <MenuCard key={item.id} item={item} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <p className="py-16 text-center text-[#b9a995]">
          Belum ada menu pada kategori ini.
        </p>
      )}
    </>
  );
}
