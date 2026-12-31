
"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";
import NavigationProgress from "@/components/NavigationProgress";

export default function SiteShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  if (pathname.startsWith("/admin")) {
    return <>{children}</>;
  }

  return (
    <>
      <NavigationProgress />
      <Header />

      <main>
        <PageTransition>{children}</PageTransition>
      </main>

      <Footer />
    </>
  );
}
