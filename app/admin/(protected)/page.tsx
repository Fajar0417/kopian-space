
import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const monthNames = [
  "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
  "Jul", "Agu", "Sep", "Okt", "Nov", "Des",
];

function formatTime(date: Date) {
  const diff = Date.now() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return "Baru saja";
  if (minutes < 60) return `${minutes} menit lalu`;
  if (hours < 24) return `${hours} jam lalu`;
  if (days < 7) return `${days} hari lalu`;

  return date.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default async function AdminDashboard() {
  const now = new Date();
  const currentYear = now.getFullYear();

  const [
    totalMenu,
    publishedMenu,
    totalGallery,
    publishedGallery,
    totalNews,
    publishedNews,
    latestMenu,
    latestGallery,
    latestNews,
  ] = await Promise.all([
    prisma.menu.count(),
    prisma.menu.count({ where: { isPublished: true } }),

    prisma.gallery.count(),
    prisma.gallery.count({ where: { isPublished: true } }),

    prisma.news.count(),
    prisma.news.count({ where: { isPublished: true } }),

    prisma.menu.findMany({
      orderBy: { createdAt: "desc" },
      take: 3,
      select: { name: true, createdAt: true },
    }),

    prisma.gallery.findMany({
      orderBy: { createdAt: "desc" },
      take: 3,
      select: { title: true, createdAt: true },
    }),

    prisma.news.findMany({
      orderBy: { createdAt: "desc" },
      take: 3,
      select: { title: true, createdAt: true },
    }),
  ]);

  const totalContent = totalMenu + totalGallery + totalNews;
  const publishedContent =
    publishedMenu + publishedGallery + publishedNews;

  const metrics = [
    {
      label: "Total Menu",
      value: totalMenu,
      change: `${publishedMenu} dipublikasikan`,
      icon: "☷",
      tone: "gold",
    },
    {
      label: "Foto Galeri",
      value: totalGallery,
      change: `${publishedGallery} dipublikasikan`,
      icon: "▧",
      tone: "copper",
    },
    {
      label: "Artikel Berita",
      value: totalNews,
      change: `${publishedNews} dipublikasikan`,
      icon: "▤",
      tone: "brown",
    },
    {
      label: "Konten Aktif",
      value: publishedContent,
      change: `Dari ${totalContent} total konten`,
      icon: "◈",
      tone: "olive",
    },
  ];

  const activities = [
    ...latestMenu.map((item) => ({
      title: `Menu: ${item.name}`,
      detail: "Konten menu ditambahkan",
      time: item.createdAt,
      color: "gold",
    })),
    ...latestGallery.map((item) => ({
      title: `Galeri: ${item.title}`,
      detail: "Foto galeri ditambahkan",
      time: item.createdAt,
      color: "copper",
    })),
    ...latestNews.map((item) => ({
      title: `Berita: ${item.title}`,
      detail: "Artikel berita ditambahkan",
      time: item.createdAt,
      color: "brown",
    })),
  ]
    .sort((a, b) => b.time.getTime() - a.time.getTime())
    .slice(0, 6);

  const monthlyContent = await Promise.all(
    monthNames.map(async (_, index) => {
      const start = new Date(currentYear, index, 1);
      const end = new Date(currentYear, index + 1, 1);

      const [menu, gallery, news] = await Promise.all([
        prisma.menu.count({
          where: { createdAt: { gte: start, lt: end } },
        }),
        prisma.gallery.count({
          where: { createdAt: { gte: start, lt: end } },
        }),
        prisma.news.count({
          where: { createdAt: { gte: start, lt: end } },
        }),
      ]);

      return {
        month: monthNames[index],
        total: menu + gallery + news,
      };
    })
  );

  const maxMonthly = Math.max(
    ...monthlyContent.map((item) => item.total),
    1
  );

  const today = now.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).toUpperCase();

  return (
    <main className="admin-content">
      {/* WELCOME */}
      <section className="admin-welcome">
        <div className="admin-welcome-copy">
          <span className="admin-eyebrow">
            <span /> YOUR SPACE, YOUR STORY
          </span>

          <h1>
            Welcome to
            <br />
            <em>Kopian Space.</em>
          </h1>

          <p>
            Kelola seluruh identitas dan konten Kopian Space
            dari satu tempat. Pantau menu, galeri, berita,
            dan aktivitas website secara langsung.
          </p>

          <div className="admin-welcome-actions">
            <a href="#quick-actions" className="admin-primary-btn">
              Explore workspace <span>↗</span>
            </a>

            <span className="admin-date">{today}</span>
          </div>
        </div>

        <div className="admin-orb-scene" aria-hidden="true">
          <div className="admin-orb admin-orb-one" />
          <div className="admin-orb admin-orb-two" />
          <div className="admin-orb-core">
            K<span>.</span>
          </div>
          <div className="admin-orb-ring admin-ring-one" />
          <div className="admin-orb-ring admin-ring-two" />
          <span className="admin-orb-caption">
            BREW SOMETHING
            <br />
            GREAT TODAY
          </span>
        </div>
      </section>

      {/* STATISTICS */}
      <section className="admin-section-head">
        <div>
          <span className="admin-eyebrow">AT A GLANCE</span>
          <h2>Workspace overview</h2>
        </div>

        <span className="admin-period">
          LIVE DATABASE · PRISMA
        </span>
      </section>

      <section className="admin-metrics">
        {metrics.map((m) => (
          <article
            className={`admin-metric metric-${m.tone}`}
            key={m.label}
          >
            <div className="admin-metric-top">
              <span>{m.label}</span>
              <span className="admin-metric-icon">{m.icon}</span>
            </div>

            <strong>{m.value.toLocaleString("id-ID")}</strong>

            <small>
              <i /> {m.change}
            </small>

            <div className="admin-metric-glow" />
          </article>
        ))}
      </section>

      {/* CHART AND ACTIVITIES */}
      <section className="admin-dashboard-grid">
        <article className="admin-panel">
          <div className="admin-panel-head">
            <div>
              <span className="admin-eyebrow">
                CONTENT ACTIVITY
              </span>
              <h3>Website content</h3>
            </div>

            <span className="admin-panel-tag">
              {currentYear}
            </span>
          </div>

          <div className="admin-chart">
            {monthlyContent.map((item) => (
              <div className="admin-chart-col" key={item.month}>
                <div
                  style={{
                    height: `${
                      item.total === 0
                        ? 3
                        : Math.max(
                            (item.total / maxMonthly) * 100,
                            5
                          )
                    }%`,
                  }}
                  title={`${item.total} konten`}
                />

                <span>{item.month}</span>
              </div>
            ))}
          </div>

          <div className="admin-chart-legend">
            <span>
              <i /> Konten ditambahkan
            </span>

            <small>Data berdasarkan tanggal pembuatan</small>
          </div>
        </article>

        <article className="admin-panel">
          <div className="admin-panel-head">
            <div>
              <span className="admin-eyebrow">
                LATEST UPDATES
              </span>
              <h3>Recent activity</h3>
            </div>

            <span className="admin-live">
              <i /> DATABASE
            </span>
          </div>

          <div className="admin-activity-list">
            {activities.length > 0 ? (
              activities.map((a, index) => (
                <div className="admin-activity" key={`${a.title}-${index}`}>
                  <span
                    className={`admin-activity-dot dot-${a.color}`}
                  />

                  <div>
                    <strong>{a.title}</strong>
                    <p>{a.detail}</p>
                    <small>{formatTime(a.time)}</small>
                  </div>
                </div>
              ))
            ) : (
              <p className="admin-empty">
                Belum ada aktivitas konten.
              </p>
            )}
          </div>
        </article>
      </section>

      {/* QUICK ACTIONS */}
      <section
        id="quick-actions"
        className="admin-section-head"
      >
        <div>
          <span className="admin-eyebrow">GET THINGS DONE</span>
          <h2>Quick actions</h2>
        </div>

        <span className="admin-period">
          CONTENT MANAGEMENT
        </span>
      </section>

      <section className="admin-quick-grid">
        <Link
          href="/admin/menu"
          className="admin-quick-card quick-gold"
        >
          <span>01 / MENU</span>
          <strong>Atur daftar menu</strong>
          <p>
            Tambah menu, ubah harga, kategori,
            foto, dan status publikasi.
          </p>
          <small>MANAGE MENU ↗</small>
        </Link>

        <Link
          href="/admin/galeri"
          className="admin-quick-card quick-copper"
        >
          <span>02 / GALLERY</span>
          <strong>Perbarui galeri</strong>
          <p>
            Kelola foto suasana, interior,
            dan kegiatan Kopian Space.
          </p>
          <small>MANAGE GALLERY ↗</small>
        </Link>

        <Link
          href="/admin/berita"
          className="admin-quick-card quick-brown"
        >
          <span>03 / JOURNAL</span>
          <strong>Tulis berita</strong>
          <p>
            Buat artikel, informasi terbaru,
            dan cerita Kopian Space.
          </p>
          <small>MANAGE NEWS ↗</small>
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="admin-footer">
        <span>© {currentYear} KOPIAN SPACE · ADMIN CONSOLE</span>
        <span>
          DESIGNED TO KEEP THINGS BREWING <b>✦</b>
        </span>
      </footer>
    </main>
  );
}
