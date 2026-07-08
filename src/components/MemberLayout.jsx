import { Link, useNavigate } from "react-router";
import {
  CalendarIcon,
  CardIcon,
  DumbbellIcon,
  FireIcon,
  HeartIcon,
  HomeIcon,
  ShieldIcon,
  ShoppingBagIcon,
  ShoppingCartIcon,
  TrendUpIcon,
} from "./Icons";
import { getSession, logoutUser } from "../lib/auth";

const navItems = [
  { key: "dashboard", label: "Tổng quan", href: "/member", icon: HomeIcon },
  { key: "nutrition", label: "Dinh dưỡng", href: "/member/nutrition", icon: FireIcon },
  { key: "training", label: "Luyện tập", href: "/member#schedule", icon: DumbbellIcon },
  { key: "schedule", label: "Lịch tập", href: "/member#schedule", icon: CalendarIcon },
  { key: "package", label: "Gói tập", href: "/member#package", icon: CardIcon },
  { key: "progress", label: "Tiến độ", href: "/member/body-progress", icon: TrendUpIcon },
  { key: "shop", label: "Sản phẩm", href: "/member/shop", icon: ShoppingBagIcon },
  { key: "cart", label: "Giỏ hàng", href: "/member/cart", icon: ShoppingCartIcon },
  { key: "support", label: "Hỗ trợ", href: "/member#support", icon: HeartIcon },
];

function NavItem({ item, active }) {
  const Icon = item.icon;

  return (
    <Link
      to={item.href}
      className={`group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold no-underline transition ${
        active
          ? "bg-brand-50 text-brand-800 shadow-[inset_4px_0_0_#075129]"
          : "text-slate-600 hover:bg-slate-50 hover:text-brand-800"
      }`}
    >
      <Icon className={`size-5 ${active ? "text-brand-700" : "text-slate-400 group-hover:text-brand-700"}`} />
      <span>{item.label}</span>
    </Link>
  );
}

export default function MemberLayout({ activeKey = "dashboard", children }) {
  const navigate = useNavigate();
  const session = getSession();
  const initial = session?.fullName?.trim()?.charAt(0)?.toUpperCase() || "H";

  function handleLogout() {
    logoutUser();
    navigate("/login", { replace: true });
  }

  return (
    <div className="min-h-screen bg-[#f6f8f6] text-slate-900">
      <aside className="border-b border-slate-200 bg-white/95 lg:fixed lg:inset-y-0 lg:left-0 lg:z-40 lg:flex lg:w-[272px] lg:flex-col lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between gap-4 px-5 py-4 lg:block lg:px-6 lg:py-6">
          <Link to="/member" className="flex items-center gap-3 no-underline">
            <span className="grid size-11 place-items-center rounded-2xl bg-brand-800 text-white shadow-[0_8px_20px_rgb(7_81_41/18%)]">
              <DumbbellIcon className="size-6" />
            </span>
            <span>
              <span className="block text-xl font-extrabold tracking-[-0.04em] text-brand-800">GYM PRO</span>
              <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">Hội viên</span>
            </span>
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 lg:hidden"
          >
            Đăng xuất
          </button>
        </div>

        <nav className="flex gap-2 overflow-x-auto px-4 pb-4 lg:flex-1 lg:flex-col lg:overflow-visible lg:px-4 lg:pb-0">
          {navItems.map((item) => (
            <NavItem key={item.key} item={item} active={activeKey === item.key} />
          ))}
        </nav>

        <div className="hidden border-t border-slate-100 p-4 lg:block">
          <Link to="/member#settings" className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-600 no-underline transition hover:bg-slate-50 hover:text-brand-800">
            <ShieldIcon className="size-5 text-slate-400" />
            <span>Cài đặt tài khoản</span>
          </Link>
        </div>
      </aside>

      <div className="min-h-screen lg:ml-[272px]">
        <header className="sticky top-0 z-30 hidden h-16 items-center justify-between border-b border-slate-200 bg-white/90 px-6 backdrop-blur-xl lg:flex">
          <div className="relative w-full max-w-md">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-400">⌕</span>
            <input
              type="text"
              placeholder="Tìm kiếm lịch tập, thực đơn..."
              className="h-10 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-9 pr-4 text-xs text-slate-700 outline-none transition focus:border-brand-600 focus:bg-white focus:ring-3 focus:ring-brand-600/10"
            />
          </div>

          <div className="flex items-center gap-3">
            <button type="button" className="grid size-10 place-items-center rounded-full text-slate-500 transition hover:bg-slate-100">🔔</button>
            <button type="button" className="grid size-10 place-items-center rounded-full text-slate-500 transition hover:bg-slate-100">?</button>
            <div className="mx-1 h-8 w-px bg-slate-200" />
            <div className="text-right">
              <p className="text-sm font-bold text-slate-900">{session?.fullName || "Hội viên"}</p>
              <p className="text-xs text-slate-500">{session?.email || "member@gympro.vn"}</p>
            </div>
            <span className="grid size-10 place-items-center rounded-full bg-brand-100 text-sm font-extrabold text-brand-800">{initial}</span>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
            >
              Đăng xuất
            </button>
          </div>
        </header>

        <main className="min-h-[calc(100vh-64px)] p-4 sm:p-6 xl:p-8">
          <div className="mx-auto max-w-[1500px]">{children}</div>
        </main>

        <footer className="flex flex-col items-start justify-between gap-2 border-t border-slate-200 bg-white px-6 py-4 text-[10px] text-slate-400 sm:flex-row sm:items-center lg:ml-0">
          <p>© 2026 GYM PRO Vietnam · Giao diện hội viên bản UI mock</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-brand-700">Điều khoản</a>
            <a href="#" className="hover:text-brand-700">Chính sách</a>
            <a href="#" className="font-bold hover:text-brand-700">Hỗ trợ kỹ thuật</a>
          </div>
        </footer>
      </div>
    </div>
  );
}
