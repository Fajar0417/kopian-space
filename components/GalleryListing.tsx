
"use client";

import { useMemo, useState } from "react";

export type GalleryItem = {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
};

export default function GalleryListing({
  gallery,
}: {
  gallery: GalleryItem[];
}) {
  const [active, setActive] = useState("Semua");

  const categories = useMemo(
    () => [
      "Semua",
      ...Array.from(
        new Set(gallery.map((item) => item.category).filter(Boolean))
      ),
    ],
    [gallery]
  );

  const filtered = useMemo(
    () =>
      active === "Semua"
        ? gallery
        : gallery.filter((item) => item.category === active),
    [active, gallery]
  );

  return (
    <>
      <div className="my-9 flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActive(category)}
            className={`rounded-full border px-5 py-2.5 text-sm font-bold transition ${
              active === category
                ? "border-[#d59a58] bg-[#d59a58] text-[#1b120b]"
                : "glass-chip text-[#e9dece] hover:border-[#d59a58]"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {filtered.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <article
              className="card card-motion fade-up"
              key={item.id}
            >
              <div
                className="photo relative h-64 bg-cover bg-center"
                style={{
                  backgroundImage: `url("${item.image}")`,
                }}
              >
                {item.category && (
                  <span className="glass-chip absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-bold">
                    {item.category}
                  </span>
                )}
              </div>

              <div className="p-5">
                <h2 className="text-lg font-bold">{item.title}</h2>
                <p className="mt-2 text-sm leading-6 text-[#b9a995]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="py-16 text-center text-[#b9a995]">
          Belum ada foto galeri yang diterbitkan.
        </p>
      )}
    </>
  );
}
