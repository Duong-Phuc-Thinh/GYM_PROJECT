import { useState } from "react";
import { Link } from "react-router";
import { DumbbellIcon } from "../components/Icons";
import { getSession, logoutUser } from "../lib/auth";

const avatarUrl = "https://lh3.googleusercontent.com/aida-public/AB6AXuBzPO5osqphRAHflWuJbRiN3gpKI5c7aMfEIATCFhkwhVXrkkfPBKvGoBF1D3QL4NjAuCJBaHoxamfD5B2_A9ekaoUUxgifXnHkFYQ-hrnrISwkQLws620JbHsiWTP95qdTI3eFpx8qnovDGAq56gV_X8L9AGDCbs7xKBbyQY-K9cTMLOLbezyILJ0McCeGssPVax0FCyBGSU_GarT1fhVKFclpkA0FwLSOTa9SgZiqK9UkqeGRdj6qIQ";

const navigation = [
  { key: "overview", label: "Tổng quan", icon: "dashboard", href: "/admin" },
  { key: "members", label: "Thành viên", icon: "users", href: "/admin/members" },
  { key: "plans", label: "Gói tập", icon: "workout", href: "/admin/plans" },
  { label: "Luyện tập", icon: "workout" },
  { label: "Check-in", icon: "checkin" },
  { key: "trainers", label: "Huấn luyện viên", icon: "trainer", href: "/admin/trainers" },
  { key: "classes", label: "Lớp học", icon: "classes", href: "/admin/classes" },
  { key: "workoutPlans", label: "Giáo án", icon: "book", href: "/admin/workout-plans" },
  { divider: true },
  { key: "products", label: "Sản phẩm", icon: "box", href: "/admin/products" },
  { key: "inventory", label: "Kho hàng", icon: "warehouse", href: "/admin/products/inventory-log" },
  { key: "orders", label: "Đơn hàng", icon: "receipt", href: "/admin/orders" },
  { label: "Thanh toán", icon: "payment" },
  { divider: true },
  { key: "reports", label: "Báo cáo", icon: "report", href: "/admin/reports" },
  { label: "Cài đặt", icon: "settings" },
];

const statCards = [
  { label: "Tổng hội viên", value: "1.250", icon: "users", note: "+12%", trend: true },
  { label: "Hội viên mới tháng này", value: "45", icon: "addUser", note: "+45" },
  { label: "Check-in hôm nay", value: "180", icon: "checkin", note: "Cao điểm: 17:00" },
  { label: "Doanh thu tháng", value: "245.000.000", unit: "VNĐ", icon: "payment", note: "+8%", trend: true },
];

const revenue = [42, 55, 73, 61, 85, 68, 78, 72, 89, 80, 92, 96];
const checkins = [
  { day: "T2", count: 180, width: 86 },
  { day: "CN", count: 152, width: 72 },
  { day: "T7", count: 210, width: 100 },
  { day: "T6", count: 140, width: 67 },
  { day: "T5", count: 165, width: 79 },
];

const expiringMembers = [
  { initials: "TH", name: "Trần Văn Hoàng", id: "#MB0012", plan: "VIP 12 tháng", expires: "08/07/2026", urgent: true },
  { initials: "LM", name: "Lê Thị Mai", id: "#MB0045", plan: "Cơ bản 3 tháng", expires: "11/07/2026" },
  { initials: "NQ", name: "Nguyễn Quốc Quân", id: "#MB0078", plan: "VIP 6 tháng", expires: "14/07/2026" },
];

const activities = [
  { icon: "login", text: <><strong>Phạm Anh Tuấn</strong> vừa check-in vào phòng gym.</>, meta: "2 phút trước · Cửa chính", tone: "green" },
  { icon: "addUser", text: <><strong>Nguyễn Thu Hà</strong> vừa đăng ký gói VIP 12 tháng.</>, meta: "15 phút trước · Admin Nguyễn", tone: "blue" },
  { icon: "success", text: <>Gia hạn thành công hội viên <strong>Đỗ Minh Đức</strong>.</>, meta: "45 phút trước · Thanh toán thẻ", tone: "green" },
  { icon: "cart", text: <>Đơn hàng <strong>#ORD-9912</strong> vừa được thanh toán.</>, meta: "1 giờ trước · Whey Protein", tone: "orange" },
];

export function Icon({ name, className = "size-5" }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" };
  const paths = {
    dashboard: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
    users: <><circle cx="9" cy="8" r="4" /><path d="M2 21c0-4 3-7 7-7s7 3 7 7M16 4a4 4 0 0 1 0 8M17 15c3 0 5 2 5 5" /></>,
    addUser: <><circle cx="9" cy="8" r="4" /><path d="M2 21c0-4 3-7 7-7 2 0 3.8.8 5 2M18 14v7M14.5 17.5h7" /></>,
    workout: <path d="M6.5 8v8M3.5 10v4M1.5 11.5v1M17.5 8v8M20.5 10v4M22.5 11.5v1M6.5 12h11" />,
    checkin: <><path d="M14 3h5a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5M10 17l5-5-5-5M15 12H3" /></>,
    trainer: <><rect x="5" y="4" width="14" height="17" rx="2" /><circle cx="12" cy="9" r="2.5" /><path d="M8.5 17c.5-2 1.7-3 3.5-3s3 1 3.5 3M9 4V2h6v2" /></>,
    classes: <><circle cx="8" cy="8" r="3" /><circle cx="17" cy="9" r="2.5" /><path d="M2 20c0-4 2.5-7 6-7s6 3 6 7M14 14c3-1 7 1 7 6" /></>,
    book: <><path d="M4 4h6a3 3 0 0 1 3 3v14a3 3 0 0 0-3-3H4V4ZM20 4h-4a3 3 0 0 0-3 3v14a3 3 0 0 1 3-3h4V4Z" /></>,
    box: <><path d="m4 7 8-4 8 4-8 4-8-4Z" /><path d="M4 7v10l8 4 8-4V7M12 11v10" /></>,
    warehouse: <><path d="m3 9 9-6 9 6v12H3V9Z" /><path d="M7 13h10v8H7zM3 9h18" /></>,
    receipt: <><path d="M5 3h14v19l-3-2-4 2-4-2-3 2V3Z" /><path d="M8 8h8M8 12h8M8 16h5" /></>,
    payment: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 10h18M7 15h3" /></>,
    report: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1A1.7 1.7 0 0 0 9 4.6 1.7 1.7 0 0 0 10 3V2.8h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4" /></>,
    help: <><circle cx="12" cy="12" r="10" /><path d="M9.5 9a2.6 2.6 0 1 1 4 2.2c-1 .7-1.5 1.1-1.5 2.3M12 17h.01" /></>,
    menu: <path d="M4 6h16M4 12h16M4 18h16" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    download: <><path d="M12 3v12M7 10l5 5 5-5M4 21h16" /></>,
    plus: <path d="M12 5v14M5 12h14" />,
    trend: <path d="m3 17 6-6 4 4 8-8M15 7h6v6" />,
    dots: <><circle cx="5" cy="12" r="1" fill="currentColor" stroke="none" /><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" /><circle cx="19" cy="12" r="1" fill="currentColor" stroke="none" /></>,
    login: <><path d="M14 3h5a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5M10 17l5-5-5-5M15 12H3" /></>,
    success: <><circle cx="12" cy="12" r="9" /><path d="m8 12 3 3 5-6" /></>,
    cart: <><path d="M3 4h2l2 10h10l3-7H6" /><circle cx="9" cy="20" r="1" fill="currentColor" stroke="none" /><circle cx="18" cy="20" r="1" fill="currentColor" stroke="none" /></>,
    view: <><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></>,
    edit: <><path d="m4 20 4.2-1 10.6-10.6a2 2 0 0 0-2.8-2.8L5.4 16.2 4 20Z" /><path d="m14.5 7 2.5 2.5" /></>,
    renew: <><path d="M20 7v5h-5M4 17v-5h5" /><path d="M6.1 8A7 7 0 0 1 18.5 6L20 8M4 16l1.5 2A7 7 0 0 0 18 16" /></>,
    chevronLeft: <path d="m15 18-6-6 6-6" />,
    chevronRight: <path d="m9 18 6-6-6-6" />,
    filter: <path d="M4 5h16l-6 7v6l-4 2v-8L4 5Z" />,
    trash: <><path d="M4 7h16M10 11v6M14 11v6M6 7l1 14h10l1-14M9 7V4h6v3" /></>,
    calendar: <><rect x="4" y="5" width="16" height="16" rx="2" /><path d="M8 3v4M16 3v4M4 10h16" /></>,
    lock: <><rect x="5" y="10" width="14" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
    warning: <><path d="m12 3 10 18H2L12 3Z" /><path d="M12 9v5M12 17h.01" /></>,
    fileText: <><path d="M6 3h8l4 4v14H6V3Z" /><path d="M14 3v5h5M9 13h6M9 17h6M9 9h2" /></>,
    bank: <><path d="m3 10 9-6 9 6H3ZM5 10v9M9 10v9M15 10v9M19 10v9M3 21h18" /></>,
  };
  return <svg className={className} viewBox="0 0 24 24" aria-hidden="true" {...common}>{paths[name]}</svg>;
}

export function Sidebar({ open, onClose, activeSection = "overview" }) {
  return (
    <>
      <button type="button" aria-label="Đóng menu" onClick={onClose} className={`fixed inset-0 z-40 bg-slate-950/35 backdrop-blur-sm transition lg:hidden ${open ? "visible opacity-100" : "invisible opacity-0"}`} />
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-[272px] flex-col border-r border-slate-200 bg-white transition-transform duration-300 lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex h-[88px] items-center justify-between px-6">
          <Link to="/" className="flex items-center gap-3 no-underline">
            <span className="grid size-10 place-items-center rounded-xl bg-brand-800 text-white"><DumbbellIcon className="size-6" /></span>
            <div><strong className="block text-lg font-extrabold tracking-[-0.04em] text-brand-800">GYM PRO</strong><span className="block text-[9px] font-bold uppercase tracking-[0.16em] text-slate-400">Hệ thống quản lý</span></div>
          </Link>
          <button type="button" onClick={onClose} className="grid size-9 place-items-center rounded-lg text-slate-500 hover:bg-slate-100 lg:hidden" aria-label="Đóng thanh điều hướng"><Icon name="close" /></button>
        </div>

        <nav className="admin-scrollbar flex-1 overflow-y-auto px-4 pb-5" aria-label="Điều hướng quản trị">
          {navigation.map((item, index) => {
            if (item.divider) return <div key={`divider-${index}`} className="my-4 border-t border-slate-100" />;
            const className = `mb-1 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-[13px] font-semibold transition ${item.key === activeSection ? "bg-brand-50 text-brand-800 shadow-[inset_3px_0_0_#075129]" : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"}`;
            const content = <><Icon name={item.icon} className="size-[19px] shrink-0" /><span>{item.label}</span></>;
            return item.href ? <Link key={item.label} to={item.href} onClick={onClose} className={`${className} no-underline`}>{content}</Link> : <button key={item.label} type="button" className={className}>{content}</button>;
          })}
        </nav>

        <div className="border-t border-slate-100 p-4"><div className="rounded-xl bg-brand-50 p-4"><p className="text-[11px] font-bold text-brand-800">GYM PRO Admin</p><p className="mt-1 text-[10px] leading-4 text-slate-500">Phiên bản giao diện 2.1.0</p></div></div>
      </aside>
    </>
  );
}

export function Topbar({ onMenuOpen }) {
  const session = getSession();
  const handleLogout = () => {
    logoutUser();
    window.location.assign("/login");
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-6">
      <button type="button" onClick={onMenuOpen} className="grid size-10 shrink-0 place-items-center rounded-xl text-slate-600 hover:bg-slate-100 lg:hidden" aria-label="Mở thanh điều hướng"><Icon name="menu" /></button>
      <div className="relative max-w-xl flex-1"><Icon name="search" className="pointer-events-none absolute left-3.5 top-1/2 size-[18px] -translate-y-1/2 text-slate-400" /><input type="search" placeholder="Tìm hội viên, gói tập, hóa đơn..." className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-xs outline-none transition placeholder:text-slate-400 focus:border-brand-600 focus:bg-white focus:ring-3 focus:ring-brand-600/10" /></div>
      <div className="flex items-center gap-1 sm:gap-2">
        <button type="button" className="relative grid size-10 place-items-center rounded-xl text-slate-500 hover:bg-slate-100" aria-label="Thông báo"><Icon name="bell" className="size-[19px]" /><span className="absolute right-2.5 top-2.5 size-2 rounded-full border-2 border-white bg-red-500" /></button>
        <button type="button" className="hidden size-10 place-items-center rounded-xl text-slate-500 hover:bg-slate-100 sm:grid" aria-label="Trợ giúp"><Icon name="help" className="size-[19px]" /></button>
        <span className="mx-2 hidden h-7 w-px bg-slate-200 sm:block" />
        <div className="hidden text-right md:block"><p className="text-xs font-bold text-slate-800">{session?.fullName || "Admin GYM PRO"}</p><p className="mt-0.5 text-[10px] text-slate-400">Quản trị viên</p></div>
        <img src={avatarUrl} alt="Ảnh đại diện quản trị viên" className="size-9 rounded-xl border border-slate-200 object-cover sm:size-10" />
        <button type="button" onClick={handleLogout} className="hidden h-9 rounded-xl border border-slate-200 px-3 text-[11px] font-bold text-slate-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 sm:block">Đăng xuất</button>
      </div>
    </header>
  );
}

function StatCard({ card }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_1px_2px_rgb(15_23_42/2%)] transition hover:-translate-y-0.5 hover:shadow-lg">
      <div className="flex items-start justify-between"><span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand-700"><Icon name={card.icon} className="size-6" /></span><span className={`flex items-center gap-1 text-[11px] font-semibold ${card.trend ? "text-emerald-600" : "text-slate-400"}`}>{card.note}{card.trend && <Icon name="trend" className="size-3.5" />}</span></div>
      <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">{card.label}</p><p className="mt-1 text-2xl font-bold tracking-[-0.035em] text-slate-900">{card.value} {card.unit && <span className="text-[11px] font-medium text-slate-400">{card.unit}</span>}</p>
    </article>
  );
}

function RevenueChart() {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-2">
      <div className="mb-7 flex items-center justify-between gap-4"><div><h3 className="text-base font-bold text-slate-900">Doanh thu 12 tháng</h3><p className="mt-1 text-[11px] text-slate-400">Đơn vị: triệu VNĐ</p></div><select className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-[11px] font-semibold text-slate-600 outline-none"><option>Năm 2026</option><option>Năm 2025</option></select></div>
      <div className="flex h-60 items-end gap-2 border-b border-slate-100 px-1 pt-7 sm:gap-3">
        {revenue.map((height, index) => <div key={index} className="group flex h-full flex-1 flex-col items-center justify-end gap-2"><span className="invisible text-[9px] font-semibold text-brand-700 group-hover:visible">{height}</span><div className={`w-full max-w-8 rounded-t-md transition group-hover:bg-brand-700 ${index === 11 ? "bg-brand-700" : "bg-brand-100"}`} style={{ height: `${height}%` }} /><span className="text-[9px] font-medium text-slate-400">T{index + 1}</span></div>)}
      </div>
    </article>
  );
}

function CheckinChart() {
  return (
    <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"><div><h3 className="text-base font-bold text-slate-900">Check-in gần đây</h3><p className="mt-1 text-[11px] text-slate-400">5 ngày có dữ liệu mới nhất</p></div><div className="mt-7 flex-1 space-y-5">{checkins.map((item) => <div key={item.day} className="grid grid-cols-[26px_1fr_30px] items-center gap-3"><span className="text-[11px] font-semibold text-slate-500">{item.day}</span><div className="h-2.5 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-brand-700" style={{ width: `${item.width}%` }} /></div><strong className="text-right text-[11px] text-slate-700">{item.count}</strong></div>)}</div><div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-4 text-xs"><span className="text-slate-400">Trung bình tuần</span><strong className="text-brand-700">168 lượt/ngày</strong></div></article>
  );
}

function MembersTable() {
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white"><div className="flex items-center justify-between border-b border-slate-100 p-5 sm:px-6"><div><h3 className="text-base font-bold text-slate-900">Hội viên sắp hết hạn</h3><p className="mt-1 text-[11px] text-slate-400">Cần theo dõi trong 14 ngày tới</p></div><button type="button" className="text-xs font-bold text-brand-700 hover:underline">Xem tất cả</button></div><div className="overflow-x-auto"><table className="w-full min-w-[620px] text-left"><thead className="bg-slate-50 text-[10px] uppercase tracking-[0.08em] text-slate-400"><tr><th className="px-6 py-3 font-semibold">Hội viên</th><th className="px-5 py-3 font-semibold">Gói tập</th><th className="px-5 py-3 font-semibold">Hết hạn</th><th className="px-6 py-3 text-right font-semibold">Hành động</th></tr></thead><tbody className="divide-y divide-slate-100">{expiringMembers.map((member) => <tr key={member.id} className="text-xs transition hover:bg-slate-50"><td className="px-6 py-4"><div className="flex items-center gap-3"><span className="grid size-9 place-items-center rounded-full bg-brand-50 text-[10px] font-bold text-brand-700">{member.initials}</span><div><strong className="block text-slate-800">{member.name}</strong><span className="mt-0.5 block text-[9px] text-slate-400">{member.id}</span></div></div></td><td className="px-5 py-4 text-slate-500">{member.plan}</td><td className="px-5 py-4"><span className={`rounded-lg px-2.5 py-1.5 text-[10px] font-semibold ${member.urgent ? "bg-red-50 text-red-600" : "bg-amber-50 text-amber-700"}`}>{member.expires}</span></td><td className="px-6 py-4 text-right"><Link to="/admin/members/package-registration" className="font-bold text-brand-700 no-underline hover:underline">Gia hạn</Link></td></tr>)}</tbody></table></div></article>
  );
}

function ActivityFeed() {
  const tones = { green: "bg-brand-50 text-brand-700", blue: "bg-sky-50 text-sky-700", orange: "bg-orange-50 text-orange-700" };
  return (
    <article className="rounded-2xl border border-slate-200 bg-white"><div className="flex items-center justify-between border-b border-slate-100 p-5 sm:px-6"><div><h3 className="text-base font-bold text-slate-900">Hoạt động mới nhất</h3><p className="mt-1 text-[11px] text-slate-400">Cập nhật theo thời gian thực</p></div><button type="button" className="grid size-8 place-items-center rounded-lg text-slate-400 hover:bg-slate-100" aria-label="Tùy chọn"><Icon name="dots" /></button></div><div className="space-y-5 p-5 sm:p-6">{activities.map((item, index) => <div key={index} className="flex gap-3.5"><span className={`grid size-10 shrink-0 place-items-center rounded-xl ${tones[item.tone]}`}><Icon name={item.icon} className="size-[18px]" /></span><div><p className="text-xs leading-5 text-slate-600">{item.text}</p><p className="mt-1 text-[10px] text-slate-400">{item.meta}</p></div></div>)}</div></article>
  );
}

export default function AdminPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <div className="min-h-screen bg-[#f6f8f6] text-slate-900">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex min-h-screen flex-col lg:ml-[272px]">
        <Topbar onMenuOpen={() => setSidebarOpen(true)} />
        <main className="flex-1 p-4 sm:p-6 xl:p-8">
          <div className="mx-auto max-w-[1500px]">
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-[11px] font-bold uppercase tracking-[0.15em] text-brand-700">Bảng điều khiển</p><h1 className="mt-1 text-2xl font-bold tracking-[-0.04em] text-slate-900 sm:text-3xl">Tổng quan hệ thống</h1><p className="mt-2 text-xs text-slate-500 sm:text-sm">Chào mừng trở lại, hôm nay là Thứ Hai, ngày 6 tháng 7 năm 2026.</p></div><div className="flex gap-2"><button type="button" className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-xs font-bold text-slate-600 hover:border-slate-300"><Icon name="download" className="size-4" /> Xuất báo cáo</button><button type="button" className="inline-flex h-10 items-center gap-2 rounded-xl bg-brand-800 px-4 text-xs font-bold text-white hover:bg-brand-900"><Icon name="plus" className="size-4" /> Thêm hội viên</button></div></div>
            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{statCards.map((card) => <StatCard key={card.label} card={card} />)}</section>
            <section className="mt-5 grid gap-5 xl:grid-cols-3"><RevenueChart /><CheckinChart /></section>
            <section className="mt-5 grid gap-5 xl:grid-cols-2"><MembersTable /><ActivityFeed /></section>
          </div>
        </main>
        <footer className="flex flex-col items-center justify-between gap-2 border-t border-slate-200 bg-white px-6 py-4 text-[10px] text-slate-400 sm:flex-row"><p>© 2026 GYM PRO Vietnam · Phiên bản 2.1.0</p><div className="flex gap-5"><a href="#">Điều khoản</a><a href="#">Hỗ trợ</a></div></footer>
      </div>
    </div>
  );
}
