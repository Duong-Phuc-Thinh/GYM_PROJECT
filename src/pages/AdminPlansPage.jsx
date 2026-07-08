import { useState } from "react";
import { Link } from "react-router";
import { Icon, Sidebar, Topbar } from "./AdminPage";

const stats = [
  { label: "Tổng doanh thu tháng", value: "450M", unit: "VNĐ", icon: "payment", tone: "brand", note: "+18% so với tháng trước" },
  { label: "Hội viên hoạt động", value: "1,280", icon: "users", tone: "sky", note: "Đang dùng gói tập" },
  { label: "Số lượng gói tập", value: "12", icon: "workout", tone: "amber", note: "4 gói đang bán chạy" },
  { label: "Tăng trưởng", value: "+12.5%", icon: "trend", tone: "rose", note: "Doanh thu gói tập" },
];

const plans = [
  {
    name: "Gói Gold 12 Tháng",
    description: "Full dịch vụ + hồ bơi",
    duration: "12 tháng",
    price: "15.500.000",
    members: 452,
    status: "active",
    badge: "gold",
  },
  {
    name: "Gói Silver 6 Tháng",
    description: "Gym + Yoga cơ bản",
    duration: "6 tháng",
    price: "8.200.000",
    members: 312,
    status: "active",
    badge: "silver",
  },
  {
    name: "Gói Basic 3 Tháng",
    description: "Gym giờ thấp điểm",
    duration: "3 tháng",
    price: "4.500.000",
    members: 185,
    status: "paused",
    badge: "basic",
  },
  {
    name: "Gói Sinh Viên",
    description: "Yêu cầu thẻ sinh viên",
    duration: "1 tháng",
    price: "1.200.000",
    members: 89,
    status: "active",
    badge: "student",
  },
];

const statTones = {
  brand: "bg-brand-50 text-brand-700",
  sky: "bg-sky-50 text-sky-700",
  amber: "bg-amber-50 text-amber-700",
  rose: "bg-rose-50 text-rose-700",
};

const planBadges = {
  gold: { icon: "success", className: "bg-amber-100 text-amber-700" },
  silver: { icon: "success", className: "bg-slate-100 text-slate-500" },
  basic: { icon: "workout", className: "bg-brand-50 text-brand-700" },
  student: { icon: "trend", className: "bg-orange-100 text-orange-700" },
};

const statuses = {
  active: { label: "Đang bán", className: "border-emerald-200 bg-emerald-50 text-emerald-700" },
  paused: { label: "Ngừng bán", className: "border-red-200 bg-red-50 text-red-600" },
};

function StatCard({ item }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_1px_3px_rgb(15_23_42/3%)]">
      <div className="flex items-start gap-4">
        <span className={`grid size-12 shrink-0 place-items-center rounded-2xl ${statTones[item.tone]}`}>
          <Icon name={item.icon} className="size-6" />
        </span>
        <div className="min-w-0">
          <p className="text-[11px] font-semibold text-slate-400">{item.label}</p>
          <p className="mt-1 text-2xl font-bold tracking-[-0.04em] text-slate-900">
            {item.value} {item.unit && <span className="text-xs font-semibold text-slate-400">{item.unit}</span>}
          </p>
          <p className="mt-1 text-[10px] text-slate-400">{item.note}</p>
        </div>
      </div>
    </article>
  );
}

function Filters() {
  return (
    <section className="mb-5 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 xl:flex-row xl:items-center">
      <div className="relative min-w-0 flex-1">
        <Icon name="search" className="pointer-events-none absolute left-3.5 top-1/2 size-[17px] -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          placeholder="Tìm kiếm gói tập, mô tả hoặc mã số..."
          className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-xs outline-none placeholder:text-slate-400 focus:border-brand-600 focus:bg-white focus:ring-3 focus:ring-brand-600/10"
        />
      </div>

      <div className="grid grid-cols-2 gap-3 sm:flex">
        <select defaultValue="" className="h-10 min-w-0 rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-600 outline-none sm:min-w-40">
          <option value="">Trạng thái</option>
          <option>Đang bán</option>
          <option>Ngừng bán</option>
        </select>
        <select defaultValue="" className="h-10 min-w-0 rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-600 outline-none sm:min-w-40">
          <option value="">Thời hạn</option>
          <option>1 tháng</option>
          <option>3 tháng</option>
          <option>6 tháng</option>
          <option>12 tháng</option>
        </select>
        <button type="button" className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-xs font-bold text-slate-600 transition hover:border-slate-300">
          <Icon name="filter" className="size-4" />
          Lọc
        </button>
        <button type="button" className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-xs font-bold text-slate-600 transition hover:border-slate-300">
          <Icon name="download" className="size-4" />
          Xuất file
        </button>
      </div>
    </section>
  );
}

function PlanNameCell({ plan }) {
  const badge = planBadges[plan.badge];

  return (
    <div className="flex items-center gap-3">
      <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${badge.className}`}>
        <Icon name={badge.icon} className="size-[19px]" />
      </span>
      <div>
        <strong className="block text-[13px] text-slate-800">{plan.name}</strong>
        <span className="mt-1 block text-[10px] text-slate-400">{plan.description}</span>
      </div>
    </div>
  );
}

function ActionButton({ icon, label, danger = false }) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      className={`grid size-8 place-items-center rounded-lg transition hover:bg-slate-100 ${danger ? "text-slate-400 hover:text-red-600" : "text-slate-400 hover:text-slate-700"}`}
    >
      <Icon name={icon} className="size-[17px]" />
    </button>
  );
}

function PlansTable() {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_1px_3px_rgb(15_23_42/3%)]">
      <div className="flex flex-col justify-between gap-3 border-b border-slate-100 bg-slate-50 px-5 py-4 sm:flex-row sm:items-center sm:px-6">
        <div>
          <h2 className="text-base font-bold text-slate-900">Danh sách gói tập hiện hành</h2>
          <p className="mt-1 text-[11px] text-slate-400">Theo dõi giá, thời hạn, số hội viên và trạng thái bán</p>
        </div>
        <div className="flex gap-2">
          <button type="button" className="grid size-9 place-items-center rounded-xl border border-slate-200 bg-white text-slate-500 transition hover:border-slate-300" aria-label="Lọc danh sách">
            <Icon name="filter" className="size-4" />
          </button>
          <button type="button" className="grid size-9 place-items-center rounded-xl border border-slate-200 bg-white text-slate-500 transition hover:border-slate-300" aria-label="Tải danh sách">
            <Icon name="download" className="size-4" />
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[980px] text-left">
          <thead className="bg-white text-[10px] uppercase tracking-[0.08em] text-slate-400">
            <tr>
              <th className="border-b border-slate-100 px-6 py-3.5 font-semibold">Tên gói tập</th>
              <th className="border-b border-slate-100 px-5 py-3.5 font-semibold">Thời hạn</th>
              <th className="border-b border-slate-100 px-5 py-3.5 text-right font-semibold">Giá niêm yết</th>
              <th className="border-b border-slate-100 px-5 py-3.5 text-center font-semibold">Hội viên</th>
              <th className="border-b border-slate-100 px-5 py-3.5 font-semibold">Trạng thái</th>
              <th className="border-b border-slate-100 px-6 py-3.5 text-right font-semibold">Hành động</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {plans.map((plan) => {
              const status = statuses[plan.status];
              return (
                <tr key={plan.name} className="group text-xs transition hover:bg-slate-50/80">
                  <td className="px-6 py-4"><PlanNameCell plan={plan} /></td>
                  <td className="px-5 py-4 font-medium text-slate-600">{plan.duration}</td>
                  <td className="px-5 py-4 text-right font-semibold text-slate-800">{plan.price} <span className="text-[10px] text-slate-400">VNĐ</span></td>
                  <td className="px-5 py-4 text-center">
                    <span className="rounded-full bg-slate-100 px-3 py-1.5 text-[10px] font-bold text-slate-600">{plan.members}</span>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[10px] font-bold ${status.className}`}>
                      <span className="size-1.5 rounded-full bg-current" />
                      {status.label}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-1 opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100">
                      <ActionButton icon="edit" label="Sửa gói tập" />
                      <ActionButton icon="view" label="Xem chi tiết" />
                      <ActionButton icon="trash" label="Xóa gói tập" danger />
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <Pagination />
    </section>
  );
}

function Pagination() {
  return (
    <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-100 px-5 py-4 sm:flex-row sm:px-6">
      <p className="text-[10px] text-slate-400">Hiển thị <strong className="text-slate-600">1 - 4</strong> trong tổng số <strong className="text-slate-600">12</strong> gói tập</p>
      <div className="flex items-center gap-1.5">
        <PageButton icon="chevronLeft" disabled />
        <PageButton label="1" active />
        <PageButton label="2" />
        <PageButton label="3" />
        <PageButton icon="chevronRight" />
      </div>
    </div>
  );
}

function PageButton({ label, icon, active = false, disabled = false }) {
  return (
    <button type="button" disabled={disabled} className={`grid size-9 place-items-center rounded-lg text-[11px] font-bold transition disabled:opacity-35 ${active ? "bg-brand-800 text-white" : "border border-slate-200 text-slate-500 hover:bg-slate-50"}`}>
      {icon ? <Icon name={icon} className="size-4" /> : label}
    </button>
  );
}

export default function AdminPlansPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f6f8f6] text-slate-900">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} activeSection="plans" />
      <div className="flex min-h-screen flex-col lg:ml-[272px]">
        <Topbar onMenuOpen={() => setSidebarOpen(true)} />

        <main className="flex-1 p-4 sm:p-6 xl:p-8">
          <div className="mx-auto max-w-[1500px]">
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-brand-700">Quản lý kinh doanh</p>
                <h1 className="mt-1 text-2xl font-bold tracking-[-0.04em] text-slate-900 sm:text-3xl">Quản lý gói tập</h1>
                <p className="mt-2 text-xs text-slate-500 sm:text-sm">Thiết lập và quản lý các chương trình tập luyện cho hội viên.</p>
              </div>
              <Link to="/admin/members/package-registration" className="inline-flex h-10 w-fit items-center gap-2 rounded-xl bg-brand-800 px-4 text-xs font-bold text-white no-underline shadow-[0_6px_18px_rgb(7_81_41/18%)] transition hover:bg-brand-900">
                <Icon name="plus" className="size-4" />
                Thêm gói mới
              </Link>
            </div>

            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((item) => <StatCard key={item.label} item={item} />)}
            </section>

            <div className="mt-5">
              <Filters />
              <PlansTable />
            </div>
          </div>
        </main>

        <footer className="flex flex-col items-center justify-between gap-2 border-t border-slate-200 bg-white px-6 py-4 text-[10px] text-slate-400 sm:flex-row">
          <p>© 2026 GYM PRO Vietnam · Phiên bản 2.1.0</p>
          <div className="flex gap-5">
            <a href="#">Điều khoản</a>
            <a href="#">Bảo mật</a>
            <a href="#">Hỗ trợ</a>
          </div>
        </footer>
      </div>
    </div>
  );
}
