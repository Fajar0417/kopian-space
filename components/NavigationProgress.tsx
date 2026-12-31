
"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function NavigationProgress() {
  const pathname = usePathname();
  const [active, setActive] = useState(false);

  useEffect(() => {
    setActive(true);

    const timer = window.setTimeout(() => {
      setActive(false);
    }, 650);

    return () => window.clearTimeout(timer);
  }, [pathname]);

  return (
    <div className="pointer-events-none fixed left-0 top-0 z-[9999] h-[3px] w-full">
      {active && (
        <motion.div
          initial={{ scaleX: 0, opacity: 1 }}
          animate={{ scaleX: 1, opacity: [1, 1, 0] }}
          transition={{
            scaleX: {
              duration: 0.55,
              ease: [0.22, 1, 0.36, 1],
            },
            opacity: {
              duration: 0.7,
              times: [0, 0.75, 1],
            },
          }}
          style={{ transformOrigin: "left" }}
          className="h-full w-full bg-gradient-to-r from-[#8d572c] via-[#e5b477] to-[#f5d6a5] shadow-[0_0_12px_#d59a58]"
        />
      )}
    </div>
  );
}
