"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function AboutSection() {
  return (
    <section className="relative overflow-hidden py-24">
      <div className="container grid items-center gap-14 lg:grid-cols-2">

        {/* Image Composition */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[540px]"
        >
          <div className="relative h-[420px] overflow-hidden rounded-2xl border border-[#d59a58]/20">
            <Image
              src="/images/about-kopian-1.webp"
              alt="Suasana Kopian Space"
              fill
              sizes="(max-width: 768px) 100vw, 540px"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 35, rotate: 5 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25, duration: 0.8 }}
            className="absolute -bottom-12 -right-5 h-48 w-48 overflow-hidden rounded-2xl border-4 border-[#211a14] shadow-2xl sm:-right-8 sm:h-56 sm:w-56"
          >
            <Image
              src="/images/about-kopian-2.webp"
              alt="Detail interior Kopian Space"
              fill
              sizes="224px"
              className="object-cover"
            />
          </motion.div>

          <div className="absolute -left-5 -top-5 -z-10 h-40 w-40 rounded-full bg-[#d59a58]/10 blur-3xl" />
        </motion.div>

        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <p className="eyebrow mb-4">OUR STORY</p>

          <h2 className="display text-4xl font-bold leading-tight sm:text-5xl">
            More than coffee,
            <span className="mt-2 block italic text-[#e4b47e]">
              it’s a place to connect.
            </span>
          </h2>

          <p className="mt-6 leading-8 text-[#b9a995]">
            Kopian Space hadir sebagai ruang untuk menikmati kopi,
            berbagi cerita, dan menciptakan momen berharga.
            Kami percaya bahwa setiap cangkir memiliki cerita
            dan setiap pertemuan membawa pengalaman.
          </p>

          <motion.div
            whileHover={{ x: 6 }}
            className="mt-8 inline-flex"
          >
            <a
              href="/tentang/"
              className="outline-button"
            >
              Kenali Kami <span className="ml-2">↗</span>
            </a>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}