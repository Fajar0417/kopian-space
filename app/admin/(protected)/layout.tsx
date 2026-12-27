export const dynamic = "force-dynamic";
import { redirect } from "next/navigation";
import AdminSidebar from "@/components/AdminSidebar";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export default async function ProtectedAdminLayout({ children }: { children: React.ReactNode }) {
  if (!(await isAdminAuthenticated())) redirect("/admin/login");
  return <div className="admin-root"><AdminSidebar /><div className="admin-main">
    <header className="admin-topbar">
      <div><span className="admin-top-kicker">KOPIAN SPACE / ADMIN</span><div className="admin-top-title">Control Center</div></div>
      <div className="admin-top-right">
        <span className="admin-live"><i /> SYSTEM ONLINE</span>
        <form action="/api/admin/logout" method="post"><button className="admin-logout-btn" type="submit">LOG OUT ↗</button></form>
        <div className="admin-avatar">KS</div>
      </div>
    </header>
    {children}
  </div></div>;
}
