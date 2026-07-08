import { useState } from "react";
import { Link } from "react-router";
import { Icon, Sidebar, Topbar } from "./AdminPage";

const memberImages = {
  quan: "https://lh3.googleusercontent.com/aida-public/AB6AXuBNVkf1QwSlpe1FYTJxHvlI950I_ykS6ElALm2shkq3D4dszpdt11VkjAbuqmEG6I9PFSmY3OjIthn1so4VyH4mnyqbC2dnu8QALjnlhlYS76LoFKfn6aMy0kqh7Zx6nsZaLy6LuZAatwYJdKLy28Zuqpiwn720QvmNotGkG1fRcjrBid6zo_dLEOWHXaNABbI6t_VwgjOyPZRYukDM_-Pcwg3ISVSqI-YE-hbOxjQ6nShVGb-PGVWjiQ",
  huong: "https://lh3.googleusercontent.com/aida-public/AB6AXuAQFsp6FT5vxdZJUb8y0oPr39C8sYrD-555oWiEf11yUECNkOsL2g4t2dVSfHWKxBSJlaV_B0vnVe_GyqYRnGFXzwnqzlhMJO6sDTVpDqVfo5sYTOcemy1QTbxnuliXkG1o4V5m0hJ7mf1X1Hiz19zA8DrK3PnTAIKPbqDbcDdhsq6Ijwn-U_C0Ax9c5_X84rpqWP67pYMZ7zEW4ZQeE2Z6IByCuePxTQsjWrrOTYDHyOeauXJB3yxzoQ",
};

const members = [
  { name: "Nguyễn Minh Quân", email: "quan.nm@email.com", code: "HV-2026-001", phone: "090 123 4567", plan: "Platinum 12M", planTone: "blue", expiry: "15/12/2026", status: "active", checkin: "08:30 hôm nay", image: memberImages.quan },
  { name: "Lê Thị Thu Hương", email: "thuhuong.le@email.com", code: "HV-2025-452", phone: "091 444 8888", plan: "Gold 06M", planTone: "amber", expiry: "10/06/2026", status: "expired", checkin: "2 ngày trước", image: memberImages.huong },
  { name: "Trần Anh Duy", email: "duy.tran@email.com", code: "HV-2026-038", phone: "098 772 4105", plan: "Silver 03M", planTone: "slate", expiry: "28/09/2026", status: "active", checkin: "09:12 hôm nay", initials: "TD" },
  { name: "Phạm Ngọc Lan", email: "lan.pham@email.com", code: "HV-2025-319", phone: "093 615 2288", plan: "Basic 01M", planTone: "green", expiry: "02/07/2026", status: "locked", checkin: "18 ngày trước", initials: "PL" },
  { name: "Đỗ Minh Khôi", email: "khoi.do@email.com", code: "HV-2026-174", phone: "097 321 9002", plan: "Gold 06M", planTone: "amber", expiry: "20/11/2026", status: "active", checkin: "Hôm qua", initials: "ĐK" },
  { name: "Vũ Thanh Hà", email: "ha.vu@email.com", code: "HV-2026-205", phone: "096 550 7821", plan: "Platinum 12M", planTone: "blue", expiry: "05/02/2027", status: "active", checkin: "07:45 hôm nay", initials: "VH" },
  { name: "Hoàng Tuấn Anh", email: "tuananh.h@email.com", code: "HV-2025-087", phone: "090 884 1136", plan: "Silver 03M", planTone: "slate", expiry: "30/06/2026", status: "expired", checkin: "9 ngày trước", initials: "HA" },
];

const statuses = {
  active: { label: "Hoạt động", className: "bg-emerald-50 text-emerald-700" },
  expired: { label: "Hết hạn", className: "bg-red-50 text-red-600" },
  locked: { label: "Đã khóa", className: "bg-slate-100 text-slate-500" },
};

const planTones = {
  blue: "bg-sky-50 text-sky-700",
  amber: "bg-amber-50 text-amber-700",
  slate: "bg-slate-100 text-slate-600",
  green: "bg-brand-50 text-brand-700",
};

function MemberAvatar({ member }) {
  if (member.image) return <img src={member.image} alt={`Ảnh hội viên ${member.name}`} className="size-10 rounded-full object-cover" />;
  return <span className="grid size-10 place-items-center rounded-full bg-brand-50 text-[11px] font-bold text-brand-700">{member.initials}</span>;
}

function Filters() {
  return (
    <section className="mb-5 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 xl:flex-row xl:items-center">
      <div className="relative min-w-0 flex-1"><Icon name="search" className="pointer-events-none absolute left-3.5 top-1/2 size-[17px] -translate-y-1/2 text-slate-400" /><input type="search" placeholder="Tên, email hoặc số điện thoại..." className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-xs outline-none placeholder:text-slate-400 focus:border-brand-600 focus:bg-white focus:ring-3 focus:ring-brand-600/10" /></div>
      <div className="grid grid-cols-2 gap-3 sm:flex">
        <select defaultValue="" className="h-10 min-w-0 rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-600 outline-none sm:min-w-40"><option value="">Trạng thái</option><option>Đang hoạt động</option><option>Hết hạn</option><option>Đã khóa</option></select>
        <select defaultValue="" className="h-10 min-w-0 rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-600 outline-none sm:min-w-40"><option value="">Gói tập</option><option>Platinum 12 tháng</option><option>Gold 6 tháng</option><option>Silver 3 tháng</option><option>Basic 1 tháng</option></select>
        <button type="button" className="col-span-2 inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-xs font-bold text-slate-600 transition hover:border-slate-300 sm:col-span-1"><Icon name="download" className="size-4" /> Xuất Excel</button>
      </div>
    </section>
  );
}

function MembersTable() {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_1px_3px_rgb(15_23_42/3%)]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1180px] border-collapse text-left">
          <thead className="bg-slate-50 text-[10px] uppercase tracking-[0.08em] text-slate-400"><tr><th className="px-6 py-3.5 font-semibold">Hội viên</th><th className="px-5 py-3.5 font-semibold">Mã HV</th><th className="px-5 py-3.5 font-semibold">Số điện thoại</th><th className="px-5 py-3.5 font-semibold">Gói hiện tại</th><th className="px-5 py-3.5 font-semibold">Ngày hết hạn</th><th className="px-5 py-3.5 font-semibold">Trạng thái</th><th className="px-5 py-3.5 font-semibold">Lần cuối check-in</th><th className="px-5 py-3.5 text-center font-semibold">Thao tác</th></tr></thead>
          <tbody className="divide-y divide-slate-100">
            {members.map((member) => {
              const status = statuses[member.status];
              return <tr key={member.code} className="text-xs transition hover:bg-slate-50/80"><td className="px-6 py-3.5"><div className="flex items-center gap-3"><MemberAvatar member={member} /><div><strong className="block text-[12px] text-slate-800">{member.name}</strong><span className="mt-1 block text-[10px] text-slate-400">{member.email}</span></div></div></td><td className="px-5 py-3.5 font-medium text-slate-500">{member.code}</td><td className="px-5 py-3.5 text-slate-600">{member.phone}</td><td className="px-5 py-3.5"><span className={`rounded-full px-3 py-1.5 text-[10px] font-bold ${planTones[member.planTone]}`}>{member.plan}</span></td><td className={`px-5 py-3.5 font-medium ${member.status === "expired" ? "text-red-600" : "text-slate-600"}`}>{member.expiry}</td><td className="px-5 py-3.5"><span className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[10px] font-semibold ${status.className}`}><span className="size-1.5 rounded-full bg-current" />{status.label}</span></td><td className="px-5 py-3.5 text-slate-500">{member.checkin}</td><td className="px-5 py-3.5"><div className="flex justify-center gap-1"><ActionButton icon="view" label="Xem chi tiết" href={`/admin/members/${encodeURIComponent(member.code)}`} /><ActionButton icon="edit" label="Chỉnh sửa" /><ActionButton icon="renew" label="Gia hạn" href="/admin/members/package-registration" primary /></div></td></tr>;
            })}
          </tbody>
        </table>
      </div>
      <Pagination />
    </section>
  );
}

function ActionButton({ icon, label, href, primary = false }) {
  const className = `grid size-8 place-items-center rounded-lg transition hover:bg-slate-100 ${primary ? "text-brand-700" : "text-slate-400 hover:text-slate-700"}`;
  const content = <Icon name={icon} className="size-[17px]" />;

  if (href) return <Link to={href} title={label} aria-label={label} className={className}>{content}</Link>;
  return <button type="button" title={label} aria-label={label} className={className}>{content}</button>;
}

function Pagination() {
  return (
    <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-100 px-5 py-4 sm:flex-row sm:px-6"><p className="text-[10px] text-slate-400">Hiển thị <strong className="text-slate-600">1–25</strong> trong số <strong className="text-slate-600">1.250</strong> kết quả</p><div className="flex items-center gap-1.5"><PageButton icon="chevronLeft" disabled /><PageButton label="1" active /><PageButton label="2" /><PageButton label="3" /><span className="px-1 text-xs text-slate-400">…</span><PageButton label="50" /><PageButton icon="chevronRight" /></div></div>
  );
}

function PageButton({ label, icon, active = false, disabled = false }) {
  return <button type="button" disabled={disabled} className={`grid size-9 place-items-center rounded-lg text-[11px] font-bold transition disabled:opacity-35 ${active ? "bg-brand-800 text-white" : "border border-slate-200 text-slate-500 hover:bg-slate-50"}`}>{icon ? <Icon name={icon} className="size-4" /> : label}</button>;
}

export default function AdminMembersPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <div className="min-h-screen bg-[#f6f8f6] text-slate-900">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} activeSection="members" />
      <div className="flex min-h-screen flex-col lg:ml-[272px]">
        <Topbar onMenuOpen={() => setSidebarOpen(true)} />
        <main className="flex-1 p-4 sm:p-6 xl:p-8">
          <div className="mx-auto max-w-[1500px]">
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-[11px] font-bold uppercase tracking-[0.15em] text-brand-700">Quản lý hội viên</p><h1 className="mt-1 text-2xl font-bold tracking-[-0.04em] text-slate-900 sm:text-3xl">Danh sách hội viên</h1><p className="mt-2 text-xs text-slate-500 sm:text-sm">Tổng cộng <strong className="text-brand-700">1.250</strong> hội viên trong hệ thống</p></div><button type="button" className="inline-flex h-10 w-fit items-center gap-2 rounded-xl bg-brand-800 px-4 text-xs font-bold text-white shadow-[0_6px_18px_rgb(7_81_41/18%)] transition hover:bg-brand-900"><Icon name="plus" className="size-4" /> Thêm hội viên mới</button></div>
            <Filters />
            <MembersTable />
          </div>
        </main>
        <footer className="flex flex-col items-center justify-between gap-2 border-t border-slate-200 bg-white px-6 py-4 text-[10px] text-slate-400 sm:flex-row"><p>© 2026 GYM PRO Vietnam · Phiên bản 2.1.0</p><div className="flex gap-5"><a href="#">Điều khoản</a><a href="#">Hỗ trợ</a></div></footer>
      </div>
    </div>
  );
}
