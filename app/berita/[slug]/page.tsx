
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

function dateLabel(date: Date) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const article = await prisma.news.findFirst({
    where: {
      slug,
      isPublished: true,
    },
  });

  if (!article) {
    notFound();
  }

  const date = article.publishedAt || article.createdAt;

  return (
    <article className="section min-h-screen">
      <div className="container max-w-4xl">
        <Link
          href="/berita/"
          className="mb-8 inline-flex text-sm font-bold text-[#d59a58]"
        >
          ← Kembali ke berita
        </Link>

        <p className="eyebrow mb-4">
          {dateLabel(date)}
        </p>

        <h1 className="display text-4xl font-bold leading-tight sm:text-6xl">
          {article.title}
        </h1>

        {article.image && (
          <div
            className="photo mt-9 h-72 rounded-2xl border border-white/10 bg-cover bg-center sm:h-[440px]"
            style={{
              backgroundImage: `url("${article.image}")`,
            }}
          />
        )}

        {article.excerpt && (
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-[#e5b477]">
            {article.excerpt}
          </p>
        )}

        <div className="mx-auto mt-9 max-w-2xl whitespace-pre-line text-base leading-8 text-[#c5b6a4]">
          {article.content}
        </div>

        <div className="mt-12 border-t border-white/10 pt-7">
          <Link href="/berita/" className="outline-button">
            Lihat berita lainnya
          </Link>
        </div>
      </div>
    </article>
  );
}
