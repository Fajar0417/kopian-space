const metrics = [
  { label: "Total Menu", value: "24", change: "+3 bulan ini", icon: "☷", tone: "cyan" },
  { label: "Foto Galeri", value: "48", change: "8 kategori", icon: "▧", tone: "purple" },
  { label: "Artikel Berita", value: "12", change: "2 draf", icon: "▤", tone: "pink" },
  { label: "Konten Aktif", value: "76", change: "Semua terpublikasi", icon: "◈", tone: "green" }
];
const activities = [
  { title: "Dashboard admin disiapkan", detail: "Kerangka control center Kopian Space", time: "Baru saja", color: "cyan" },
  { title: "Halaman galeri tersedia", detail: "Galeri publik dengan filter kategori", time: "Tahap sebelumnya", color: "purple" },
  { title: "Halaman berita tersedia", detail: "Daftar artikel dan halaman detail", time: "Tahap sebelumnya", color: "pink" }
];
export default function AdminDashboard() {
  return <main className="admin-content">
    <section className="admin-welcome"><div className="admin-welcome-copy">
      <span className="admin-eyebrow"><span /> YOUR SPACE, YOUR STORY</span>
      <h1>Good evening,<br /><em>Kopian Space.</em></h1>
      <p>Kelola identitas dan konten cafe dari satu tempat. Semua yang tampil di website publik nantinya dapat diatur dari sini.</p>
      <div className="admin-welcome-actions"><a href="#quick-actions" className="admin-primary-btn">Explore workspace <span>↗</span></a><span className="admin-date">24 DECEMBER 2026</span></div>
    </div><div className="admin-orb-scene" aria-hidden="true"><div className="admin-orb admin-orb-one" /><div className="admin-orb admin-orb-two" /><div className="admin-orb-core">K<span>.</span></div><div className="admin-orb-ring admin-ring-one" /><div className="admin-orb-ring admin-ring-two" /><span className="admin-orb-caption">BREW SOMETHING<br />GREAT TODAY</span></div></section>

    <section className="admin-section-head"><div><span className="admin-eyebrow">AT A GLANCE</span><h2>Workspace overview</h2></div><span className="admin-period">SAMPLE DATA · PREVIEW</span></section>
    <section className="admin-metrics">{metrics.map((m) => <article className={`admin-metric metric-${m.tone}`} key={m.label}><div className="admin-metric-top"><span>{m.label}</span><span className="admin-metric-icon">{m.icon}</span></div><strong>{m.value}</strong><small><i /> {m.change}</small><div className="admin-metric-glow" /></article>)}</section>

    <section className="admin-dashboard-grid">
      <article className="admin-panel"><div className="admin-panel-head"><div><span className="admin-eyebrow">CONTENT ACTIVITY</span><h3>Website content</h3></div><span className="admin-panel-tag">OVERVIEW</span></div>
        <div className="admin-chart">{[38,55,44,72,60,86,68,96,73,82,58,91].map((h,i)=><div className="admin-chart-col" key={i}><div style={{height:`${h}%`}} /><span>{["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"][i]}</span></div>)}</div>
        <div className="admin-chart-legend"><span><i /> Konten tersimpan</span><small>Ilustrasi · bukan data analitik asli</small></div>
      </article>
      <article className="admin-panel"><div className="admin-panel-head"><div><span className="admin-eyebrow">LATEST UPDATES</span><h3>Recent activity</h3></div><span className="admin-live"><i /> LIVE</span></div>
        <div className="admin-activity-list">{activities.map((a)=><div className="admin-activity" key={a.title}><span className={`admin-activity-dot dot-${a.color}`} /><div><strong>{a.title}</strong><p>{a.detail}</p><small>{a.time}</small></div></div>)}</div>
      </article>
    </section>

    <section id="quick-actions" className="admin-section-head"><div><span className="admin-eyebrow">GET THINGS DONE</span><h2>Quick actions</h2></div><span className="admin-period">CONTENT MANAGEMENT</span></section>
    <section className="admin-quick-grid">
      <div className="admin-quick-card quick-cyan"><span>01 / MENU</span><strong>Atur daftar menu</strong><p>Tambah produk, harga, kategori, dan foto menu.</p><small>COMING NEXT →</small></div>
      <div className="admin-quick-card quick-purple"><span>02 / GALLERY</span><strong>Perbarui galeri</strong><p>Unggah foto suasana, interior, dan kegiatan cafe.</p><small>COMING NEXT →</small></div>
      <div className="admin-quick-card quick-pink"><span>03 / JOURNAL</span><strong>Tulis berita</strong><p>Publikasikan artikel dan informasi terbaru.</p><small>COMING NEXT →</small></div>
    </section>
    <footer className="admin-footer"><span>© 2026 KOPIAN SPACE · ADMIN CONSOLE</span><span>DESIGNED TO KEEP THINGS BREWING <b>✦</b></span></footer>
  </main>;
}
