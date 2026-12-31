
"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  const textVariants = {
    hidden: { opacity: 0, y: 35, filter: "blur(8px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-[650px] items-center overflow-hidden bg-[#17130f]"
    >
      {/* Background Parallax */}
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 scale-110 bg-cover bg-center"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/hero-kopian-space.webp')",
          }}
        />
      </motion.div>

      {/* Overlay */}
      <div className="hero-shade absolute inset-0 z-[1]" />

      {/* Ambient Glow */}
      <motion.div
        animate={{
          opacity: [0.15, 0.3, 0.15],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -right-32 top-10 z-[2] h-96 w-96 rounded-full bg-[#d59a58]/20 blur-[100px]"
      />

      {/* Hero Content */}
      <motion.div
        style={{ y: contentY }}
        className="container relative z-10 py-24"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.16,
              delayChildren: 0.15,
            },
          },
        }}
      >
        <motion.p variants={textVariants} className="eyebrow mb-5">
          Coffee • Comfort • Connection
        </motion.p>

        <motion.h1
          variants={textVariants}
          className="display max-w-[620px] text-5xl font-bold leading-[.98] sm:text-7xl"
        >
          A slow ritual,
          <br />
          <span className="italic text-[#e4b47e]">
            made for your space.
          </span>
        </motion.h1>

        <motion.p
          variants={textVariants}
          className="mt-6 max-w-md text-base leading-7 text-[#e5d8c8]"
        >
          Nikmati kopi terbaik, suasana nyaman, dan momen berharga di Kopian
          Space.
        </motion.p>

        <motion.div
          variants={textVariants}
          className="mt-8 flex flex-wrap gap-3"
        >
          <motion.div whileHover={{ y: -4 }} whileTap={{ scale: 0.96 }}>
            <Link className="gold-button" href="/menu/">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M10 2v2M14 2v2" />
                <path d="M4 8h14v7a5 5 0 0 1-5 5h-4a5 5 0 0 1-5-5V8Z" />
                <path d="M18 10h1a3 3 0 1 1 0 6h-2" />
                <path d="M2 22h20" />
              </svg>
              Lihat Menu
            </Link>
          </motion.div>

          <motion.div whileHover={{ y: -4 }} whileTap={{ scale: 0.96 }}>
            <a
              className="outline-button"
              href="https://www.google.com/maps/search/?api=1&query=Kopian+Space+Kawali+Ciamis"
              target="_blank"
              rel="noreferrer"
            >
              ⌖ Temukan Lokasi
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          variants={textVariants}
          className="glass-chip mt-7 inline-flex rounded-full px-4 py-2 text-sm text-[#e6d6c3]"
        >
          ◷ &nbsp; Setiap hari · 09.00–23.00
        </motion.div>
      </motion.div>
    </section>
  );
}
