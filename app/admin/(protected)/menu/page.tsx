
import { prisma } from "@/lib/prisma";
import CreateMenuDialog from "./CreateMenuDialog";
import EditMenuDialog from "./EditMenuDialog";
import DeleteMenuDialog from "./DeleteMenuDialog";
import MenuToast from "./MenuToast";

export const dynamic = "force-dynamic";

function formatRupiah(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

export default async function MenuPage() {
  const [menus, categories] = await Promise.all([
    prisma.menu.findMany({
      include: {
        category: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    }),
    prisma.category.findMany({
      orderBy: {
        name: "asc",
      },
    }),
  ]);

  const publishedCount = menus.filter(
    (menu) => menu.isPublished
  ).length;

  const draftCount = menus.length - publishedCount;

  return (
    <main className="admin-content">
      <MenuToast />

      <section className="admin-section-head" style={{ marginTop: 0 }}>
        <div>
          <span className="admin-eyebrow">
            CONTENT MANAGEMENT
          </span>

          <h2>Menu Kopian Space</h2>

          <p style={{ color: "#8291a8", fontSize: 12, marginTop: 8 }}>
            Kelola daftar kopi, makanan, dan minuman Kopian Space.
          </p>
        </div>

        <span className="admin-period">
          {menus.length} MENU TERSIMPAN
        </span>
      </section>

      <div style={{
        display: "flex",
        justifyContent: "flex-end",
        marginBottom: 20,
      }}>
        <CreateMenuDialog categories={categories} />
      </div>

      <section className="admin-metrics">
        <article className="admin-metric metric-cyan">
          <div className="admin-metric-top">
            <span>Total Menu</span>
            <span className="admin-metric-icon">☕</span>
          </div>
          <strong>{menus.length}</strong>
          <small>Seluruh menu tersimpan</small>
          <div className="admin-metric-glow" />
        </article>

        <article className="admin-metric metric-green">
          <div className="admin-metric-top">
            <span>Published</span>
            <span className="admin-metric-icon">✓</span>
          </div>
          <strong>{publishedCount}</strong>
          <small>Menu tampil di website</small>
          <div className="admin-metric-glow" />
        </article>

        <article className="admin-metric metric-purple">
          <div className="admin-metric-top">
            <span>Draft</span>
            <span className="admin-metric-icon">◷</span>
          </div>
          <strong>{draftCount}</strong>
          <small>Menu belum dipublikasikan</small>
          <div className="admin-metric-glow" />
        </article>
      </section>

      <section className="admin-panel" style={{ marginTop: 18 }}>
        <div className="admin-panel-head">
          <div>
            <span className="admin-eyebrow">MENU DATABASE</span>
            <h3>Daftar Menu</h3>
          </div>

          <span className="admin-panel-tag">LIVE DATABASE</span>
        </div>

        {menus.length === 0 ? (
          <div style={{
            padding: "45px 15px",
            textAlign: "center",
            color: "#8291a8",
            fontSize: 12,
          }}>
            Belum ada menu. Silakan tambahkan menu pertama.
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
                  <th style={{ padding: 14 }}>MENU</th>
                  <th style={{ padding: 14 }}>KATEGORI</th>
                  <th style={{ padding: 14 }}>HARGA</th>
                  <th style={{ padding: 14 }}>STATUS</th>
                  <th style={{ padding: 14 }}>AKSI</th>
                </tr>
              </thead>

              <tbody>
                {menus.map((menu, index) => (
                  <tr
                    key={menu.id}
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
                        {menu.image ? (
                          <img
                            src={menu.image}
                            alt={menu.name}
                            style={{
                              width: 48,
                              height: 48,
                              borderRadius: 9,
                              objectFit: "cover",
                            }}
                          />
                        ) : (
                          <div style={{
                            width: 48,
                            height: 48,
                            borderRadius: 9,
                            background: "rgba(130,145,168,.12)",
                            display: "grid",
                            placeItems: "center",
                            color: "#8291a8",
                            fontSize: 18,
                          }}>
                            ☕
                          </div>
                        )}

                        <div>
                          <strong style={{ color: "#edf5ff" }}>
                            {menu.name}
                          </strong>
                          <div style={{
                            color: "#8291a8",
                            fontSize: 10,
                            marginTop: 4,
                          }}>
                            {menu.slug}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td style={{ padding: 14, color: "#aab8ca" }}>
                      {menu.category.name}
                    </td>

                    <td style={{
                      padding: 14,
                      color: "#42e8ff",
                      fontWeight: 700,
                      whiteSpace: "nowrap",
                    }}>
                      {formatRupiah(Number(menu.price))}
                    </td>

                    <td style={{ padding: 14 }}>
                      <span style={{
                        display: "inline-block",
                        padding: "6px 10px",
                        borderRadius: 20,
                        fontSize: 10,
                        fontWeight: 800,
                        background: menu.isPublished
                          ? "rgba(105,240,174,.1)"
                          : "rgba(167,139,250,.1)",
                        color: menu.isPublished
                          ? "#69f0ae"
                          : "#a78bfa",
                      }}>
                        {menu.isPublished ? "PUBLISHED" : "DRAFT"}
                      </span>
                    </td>

                    <td style={{ padding: 14 }}>
                      <div style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                      }}>
                        <EditMenuDialog
                          menu={{
                            id: menu.id,
                            name: menu.name,
                            description: menu.description ?? "",
                            price: Number(menu.price),
                            image: menu.image ?? "",
                            categoryId: menu.categoryId,
                            isPublished: menu.isPublished,
                          }}
                          categories={categories}
                        />

                        <DeleteMenuDialog
                          menuId={menu.id}
                          menuName={menu.name}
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
        <span>MENU MANAGEMENT <b>✦</b></span>
      </footer>
    </main>
  );
}
