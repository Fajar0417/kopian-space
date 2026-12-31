
import { prisma } from "@/lib/prisma";
import CreateNewsDialog from "./CreateNewsDialog";
import EditNewsDialog from "./EditNewsDialog";
import DeleteNewsDialog from "./DeleteNewsDialog";
import NewsToast from "./NewsToast";

export const dynamic = "force-dynamic";

export default async function NewsPage() {
  const newsList = await prisma.news.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  const publishedCount = newsList.filter(
    (news) => news.isPublished
  ).length;

  const draftCount = newsList.length - publishedCount;

  return (
    <main className="admin-content">
      <NewsToast />

      <section className="admin-section-head" style={{ marginTop: 0 }}>
        <div>
          <span className="admin-eyebrow">
            CONTENT MANAGEMENT
          </span>

          <h2>Berita Kopian Space</h2>

          <p style={{ color: "#8291a8", fontSize: 12, marginTop: 8 }}>
            Kelola artikel, informasi, dan berita terbaru Kopian Space.
          </p>
        </div>

        <span className="admin-period">
          {newsList.length} BERITA TERSIMPAN
        </span>
      </section>

      <div style={{
        display: "flex",
        justifyContent: "flex-end",
        marginBottom: 20,
      }}>
        <CreateNewsDialog />
      </div>

      <section className="admin-metrics">
        <article className="admin-metric metric-cyan">
          <div className="admin-metric-top">
            <span>Total Berita</span>
            <span className="admin-metric-icon">▤</span>
          </div>
          <strong>{newsList.length}</strong>
          <small>Seluruh berita tersimpan</small>
          <div className="admin-metric-glow" />
        </article>

        <article className="admin-metric metric-green">
          <div className="admin-metric-top">
            <span>Published</span>
            <span className="admin-metric-icon">✓</span>
          </div>
          <strong>{publishedCount}</strong>
          <small>Berita tampil di website</small>
          <div className="admin-metric-glow" />
        </article>

        <article className="admin-metric metric-purple">
          <div className="admin-metric-top">
            <span>Draft</span>
            <span className="admin-metric-icon">◷</span>
          </div>
          <strong>{draftCount}</strong>
          <small>Berita belum dipublikasikan</small>
          <div className="admin-metric-glow" />
        </article>
      </section>

      <section className="admin-panel" style={{ marginTop: 18 }}>
        <div className="admin-panel-head">
          <div>
            <span className="admin-eyebrow">NEWS DATABASE</span>
            <h3>Daftar Berita</h3>
          </div>

          <span className="admin-panel-tag">LIVE DATABASE</span>
        </div>

        {newsList.length === 0 ? (
          <div style={{
            padding: "45px 15px",
            textAlign: "center",
            color: "#8291a8",
            fontSize: 12,
          }}>
            Belum ada berita. Silakan tambahkan berita pertama.
          </div>
        ) : (
          <div style={{ overflowX: "auto", marginTop: 20 }}>
            <table style={{
              width: "100%",
              borderCollapse: "collapse",
              fontSize: 12,
              minWidth: 850,
            }}>
              <thead>
                <tr style={{ color: "#8291a8", textAlign: "left" }}>
                  <th style={{ padding: 14 }}>NO</th>
                  <th style={{ padding: 14 }}>BERITA</th>
                  <th style={{ padding: 14 }}>RINGKASAN</th>
                  <th style={{ padding: 14 }}>TANGGAL</th>
                  <th style={{ padding: 14 }}>STATUS</th>
                  <th style={{ padding: 14 }}>AKSI</th>
                </tr>
              </thead>

              <tbody>
                {newsList.map((news, index) => (
                  <tr
                    key={news.id}
                    style={{
                      borderTop: "1px solid rgba(140,160,190,.12)",
                    }}
                  >
                    <td style={{ padding: 14, color: "#8291a8" }}>
                      {index + 1}
                    </td>

                    <td style={{ padding: 14 }}>
                      <div style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        minWidth: 200,
                      }}>
                        {news.image ? (
                          <img
                            src={news.image}
                            alt={news.title}
                            style={{
                              width: 55,
                              height: 48,
                              borderRadius: 9,
                              objectFit: "cover",
                            }}
                          />
                        ) : (
                          <div style={{
                            width: 55,
                            height: 48,
                            borderRadius: 9,
                            background: "rgba(130,145,168,.12)",
                            display: "grid",
                            placeItems: "center",
                            color: "#8291a8",
                            fontSize: 18,
                          }}>
                            ▤
                          </div>
                        )}

                        <div>
                          <strong style={{ color: "#edf5ff" }}>
                            {news.title}
                          </strong>
                          <div style={{
                            color: "#8291a8",
                            fontSize: 10,
                            marginTop: 4,
                          }}>
                            {news.slug}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td style={{
                      padding: 14,
                      color: "#aab8ca",
                      maxWidth: 220,
                    }}>
                      {news.excerpt
                        ? news.excerpt.length > 65
                          ? `${news.excerpt.slice(0, 65)}...`
                          : news.excerpt
                        : "-"}
                    </td>

                    <td style={{
                      padding: 14,
                      color: "#aab8ca",
                      whiteSpace: "nowrap",
                    }}>
                      {new Intl.DateTimeFormat("id-ID", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      }).format(news.createdAt)}
                    </td>

                    <td style={{ padding: 14 }}>
                      <span style={{
                        display: "inline-block",
                        padding: "6px 10px",
                        borderRadius: 20,
                        fontSize: 10,
                        fontWeight: 800,
                        background: news.isPublished
                          ? "rgba(105,240,174,.1)"
                          : "rgba(167,139,250,.1)",
                        color: news.isPublished
                          ? "#69f0ae"
                          : "#a78bfa",
                      }}>
                        {news.isPublished ? "PUBLISHED" : "DRAFT"}
                      </span>
                    </td>

                    <td style={{ padding: 14 }}>
                      <div style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                      }}>
                        <EditNewsDialog
                          news={{
                            id: news.id,
                            title: news.title,
                            excerpt: news.excerpt ?? "",
                            content: news.content,
                            image: news.image ?? "",
                            isPublished: news.isPublished,
                          }}
                        />

                        <DeleteNewsDialog
                          newsId={news.id}
                          newsTitle={news.title}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <footer className="admin-footer">
        <span>© 2026 KOPIAN SPACE · ADMIN CONSOLE</span>
        <span>NEWS MANAGEMENT <b>✦</b></span>
      </footer>
    </main>
  );
}
