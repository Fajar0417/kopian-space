
import type { Metadata } from "next";
import "./globals.css";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Kopian Space | Cafe di Kawali Ciamis",
  description:
    "Temukan ruang untuk jeda di Kopian Space. Lihat menu, suasana, jam buka, dan lokasi cafe di Kawali.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
