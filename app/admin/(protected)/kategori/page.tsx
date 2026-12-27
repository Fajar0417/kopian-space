
import { prisma } from "@/lib/prisma";
import { createCategory } from "./actions";
import CreateCategoryDialog from "./CreateCategoryDialog";
import EditCategoryDialog from "./EditCategoryDialog";
import DeleteCategoryDialog from "./DeleteCategoryDialog";
import CategoryToast from "./CategoryToast";


export const dynamic = "force-dynamic";
type Props = {
    searchParams: Promise<{
        success?: string;
        error?: string;
    }>;
};

export default async function KategoriPage({ searchParams }: Props) {
    const params = await searchParams;
    const categories = await prisma.category.findMany({
        orderBy: {
            createdAt: "desc",
        },
    });

    return (
        <main className="admin-content">
           <CategoryToast />
            <section className="admin-section-head" style={{ marginTop: 0 }}>
                <div>
                    <span className="admin-eyebrow">
                        CONTENT MANAGEMENT
                    </span>
                    <h2>Kategori Menu</h2>
                    <p style={{ color: "#8291a8", fontSize: 12, marginTop: 8 }}>
                        Kelola kategori untuk mengelompokkan menu Kopian Space.
                    </p>
                </div>

                <span className="admin-period">
                    {categories.length} KATEGORI TERSIMPAN
                </span>
            </section>
            <div style={{
                display: "flex",
                justifyContent: "flex-end",
                marginBottom: 20,
            }}>
                <CreateCategoryDialog />
            </div>

            <section className="admin-metrics">
                <article className="admin-metric metric-cyan">
                    <div className="admin-metric-top">
                        <span>Total Kategori</span>
                        <span className="admin-metric-icon">▦</span>
                    </div>
                    <strong>{categories.length}</strong>
                    <small>Data dari database Neon</small>
                    <div className="admin-metric-glow" />
                </article>
            </section>

            <section className="admin-panel" style={{ marginTop: 18 }}>
                <div className="admin-panel-head">
                    <div>
                        <span className="admin-eyebrow">CATEGORY DATABASE</span>
                        <h3>Daftar Kategori</h3>
                    </div>
                    <span className="admin-panel-tag">LIVE DATABASE</span>
                </div>

                {categories.length === 0 ? (
                    <div style={{
                        padding: "45px 15px",
                        textAlign: "center",
                        color: "#8291a8",
                        fontSize: 12
                    }}>
                        Belum ada kategori. Silakan tambahkan kategori pertama.
                    </div>
                ) : (
                    <div style={{ overflowX: "auto", marginTop: 20 }}>
                        <table style={{
                            width: "100%",
                            borderCollapse: "collapse",
                            fontSize: 12
                        }}>
                            <thead>
                                <tr style={{ color: "#8291a8", textAlign: "left" }}>
                                    <th style={{ padding: 14 }}>NO</th>
                                    <th style={{ padding: 14 }}>NAMA KATEGORI</th>
                                    <th style={{ padding: 14 }}>SLUG</th>
                                    <th style={{ padding: 14 }}>DIBUAT</th>
                                    <th style={{ padding: 14 }}>AKSI</th>
                                </tr>
                            </thead>

                            <tbody>
                                {categories.map((category, index) => (
                                    <tr
                                        key={category.id}
                                        style={{
                                            borderTop: "1px solid rgba(140,160,190,.12)"
                                        }}
                                    >
                                        <td style={{ padding: 14, color: "#8291a8" }}>
                                            {index + 1}
                                        </td>
                                        <td style={{ padding: 14, fontWeight: 700 }}>
                                            {category.name}
                                        </td>
                                        <td style={{ padding: 14, color: "#42e8ff" }}>
                                            {category.slug}
                                        </td>
                                        <td style={{ padding: 14, color: "#8291a8" }}>
                                            {category.createdAt.toLocaleDateString("id-ID")}
                                        </td>
                                        <td style={{ padding: 14 }}>
                                            <div style={{
                                                display: "flex",
                                                alignItems: "center",
                                                gap: 8,
                                            }}>
                                                <EditCategoryDialog
                                                    categoryId={category.id}
                                                    categoryName={category.name}
                                                />

                                                <DeleteCategoryDialog
                                                    categoryId={category.id}
                                                    categoryName={category.name}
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
                <span>CATEGORY MANAGEMENT <b>✦</b></span>
            </footer>
        </main>
    );
}
