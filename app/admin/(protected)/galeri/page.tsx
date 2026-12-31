
import { prisma } from "@/lib/prisma";
import CreateGalleryDialog from "./CreateGalleryDialog";
import EditGalleryDialog from "./EditGalleryDialog";
import DeleteGalleryDialog from "./DeleteGalleryDialog";
import GalleryToast from "./GalleryToast";

export const dynamic = "force-dynamic";

export default async function GalleryPage() {
  const galleries = await prisma.gallery.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  const publishedCount = galleries.filter(
    (item) => item.isPublished
  ).length;

  const draftCount = galleries.length - publishedCount;

  return (
    <main className="admin-content">
      <GalleryToast />

      <section className="admin-section-head" style={{ marginTop: 0 }}>
        <div>
          <span className="admin-eyebrow">
            CONTENT MANAGEMENT
          </span>

          <h2>Galeri Kopian Space</h2>

          <p style={{ color: "#8291a8", fontSize: 12, marginTop: 8 }}>
            Kelola foto interior, kopi, makanan, dan aktivitas Kopian Space.
          </p>
        </div>

        <span className="admin-period">
          {galleries.length} FOTO TERSIMPAN
        </span>
      </section>

      <div style={{
        display: "flex",
        justifyContent: "flex-end",
        marginBottom: 20,
      }}>
        <CreateGalleryDialog />
      </div>

      <section className="admin-metrics">
        <article className="admin-metric metric-cyan">
          <div className="admin-metric-top">
            <span>Total Foto</span>
            <span className="admin-metric-icon">▧</span>
          </div>
          <strong>{galleries.length}</strong>
          <small>Seluruh foto tersimpan</small>
          <div className="admin-metric-glow" />
        </article>

        <article className="admin-metric metric-green">
          <div className="admin-metric-top">
            <span>Published</span>
            <span className="admin-metric-icon">✓</span>
          </div>
          <strong>{publishedCount}</strong>
          <small>Foto tampil di website</small>
          <div className="admin-metric-glow" />
        </article>

        <article className="admin-metric metric-purple">
          <div className="admin-metric-top">
            <span>Draft</span>
            <span className="admin-metric-icon">◷</span>
          </div>
          <strong>{draftCount}</strong>
          <small>Foto belum dipublikasikan</small>
          <div className="admin-metric-glow" />
        </article>
      </section>

      <section className="admin-panel" style={{ marginTop: 18 }}>
        <div className="admin-panel-head">
          <div>
            <span className="admin-eyebrow">GALLERY DATABASE</span>
            <h3>Daftar Galeri</h3>
          </div>

          <span className="admin-panel-tag">LIVE DATABASE</span>
        </div>

        {galleries.length === 0 ? (
          <div style={{
            padding: "45px 15px",
            textAlign: "center",
            color: "#8291a8",
            fontSize: 12,
          }}>
            Belum ada foto. Silakan tambahkan foto pertama.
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
                  <th style={{ padding: 14 }}>FOTO</th>
                  <th style={{ padding: 14 }}>KATEGORI</th>
                  <th style={{ padding: 14 }}>DESKRIPSI</th>
                  <th style={{ padding: 14 }}>STATUS</th>
                  <th style={{ padding: 14 }}>AKSI</th>
                </tr>
              </thead>

              <tbody>
                {galleries.map((item, index) => (
                  <tr
                    key={item.id}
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
                        minWidth: 180,
                      }}>
                        <img
                          src={item.image}
                          alt={item.title}
                          style={{
                            width: 64,
                            height: 48,
                            borderRadius: 9,
                            objectFit: "cover",
                          }}
                        />

                        <strong style={{ color: "#edf5ff" }}>
                          {item.title}
                        </strong>
                      </div>
                    </td>

                    <td style={{ padding: 14, color: "#aab8ca" }}>
                      {item.category || "—"}
                    </td>

                    <td style={{
                      padding: 14,
                      color: "#8291a8",
                      maxWidth: 220,
                    }}>
                      {item.description || "Tidak ada deskripsi"}
                    </td>

                    <td style={{ padding: 14 }}>
                      <span style={{
                        display: "inline-block",
                        padding: "6px 10px",
                        borderRadius: 20,
                        fontSize: 10,
                        fontWeight: 800,
                        background: item.isPublished
                          ? "rgba(105,240,174,.1)"
                          : "rgba(167,139,250,.1)",
                        color: item.isPublished
                          ? "#69f0ae"
                          : "#a78bfa",
                      }}>
                        {item.isPublished ? "PUBLISHED" : "DRAFT"}
                      </span>
                    </td>

                    <td style={{ padding: 14 }}>
                      <div style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                      }}>
                        <EditGalleryDialog
                          gallery={{
                            id: item.id,
                            title: item.title,
                            description: item.description ?? "",
                            image: item.image,
                            category: item.category ?? "",
                            isPublished: item.isPublished,
                          }}
                        />

                        <DeleteGalleryDialog
                          galleryId={item.id}
                          galleryTitle={item.title}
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
        <span>GALLERY MANAGEMENT <b>✦</b></span>
      </footer>
    </main>
  );
}
