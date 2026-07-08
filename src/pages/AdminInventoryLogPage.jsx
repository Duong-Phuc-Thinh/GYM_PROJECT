import { useMemo, useState } from "react";
import { Link } from "react-router";
import { Icon, Sidebar, Topbar } from "./AdminPage";

const inventoryLogs = [
  {
    id: "INV-240524-001",
    date: "2024-05-24",
    time: "14:30 - 24/05/2024",
    actor: "Nguyễn Thành",
    initials: "NT",
    type: "in",
    typeLabel: "Nhập kho",
    product: "Whey Protein Gold Standard",
    sku: "WHEY-GS-5LB",
    quantity: "+50",
    reason: "Nhập hàng từ nhà cung cấp MuscleUP",
    currentStock: 120,
  },
  {
    id: "INV-240524-002",
    date: "2024-05-24",
    time: "11:15 - 24/05/2024",
    actor: "Lê Huy",
    initials: "LH",
    type: "out",
    typeLabel: "Xuất kho",
    product: "Găng tay tập Gym Pro-Fit",
    sku: "GEAR-GT-XL",
    quantity: "-2",
    reason: "Bán lẻ trực tiếp tại quầy",
    currentStock: 18,
  },
  {
    id: "INV-240524-003",
    date: "2024-05-24",
    time: "09:00 - 24/05/2024",
    actor: "Quản trị viên",
    initials: "AD",
    type: "adjust",
    typeLabel: "Điều chỉnh",
    product: "Bình lắc Shaker 700ml",
    sku: "ACC-SK-700",
    quantity: "-1",
    reason: "Hư hỏng do vận chuyển nội bộ",
    currentStock: 44,
  },
  {
    id: "INV-230524-004",
    date: "2024-05-23",
    time: "17:45 - 23/05/2024",
    actor: "Nguyễn Thành",
    initials: "NT",
    type: "in",
    typeLabel: "Nhập kho",
    product: "Pre-workout C4 Original",
    sku: "PW-C4-30SV",
    quantity: "+20",
    reason: "Bổ sung hàng tồn kho định kỳ",
    currentStock: 35,
  },
  {
    id: "INV-230524-005",
    date: "2024-05-23",
    time: "15:20 - 23/05/2024",
    actor: "Lê Huy",
    initials: "LH",
    type: "out",
    typeLabel: "Xuất kho",
    product: "Thanh năng lượng Quest Bar",
    sku: "FOOD-QB-CHOC",
    quantity: "-12",
    reason: "Xuất bán cho khách hàng gói tập PT",
    currentStock: 148,
  },
];

const typeOptions = [
  ["all", "Tất cả loại"],
  ["in", "Nhập kho"],
  ["out", "Xuất kho"],
  ["adjust", "Điều chỉnh"],
];

const summaryCards = [
  { label: "Tổng nhập kho (Tháng)", value: "1,240", icon: "box", tone: "brand" },
  { label: "Tổng xuất kho (Tháng)", value: "850", icon: "download", tone: "red" },
  { label: "Điều chỉnh kho", value: "12", icon: "renew", tone: "amber" },
  { label: "Sắp hết hàng", value: "05", icon: "warning", tone: "slate" },
];

const cardToneClassNames = {
  brand: "border-brand-100 bg-brand-50 text-brand-800",
  red: "border-red-100 bg-red-50 text-red-700",
  amber: "border-amber-100 bg-amber-50 text-amber-700",
  slate: "border-slate-200 bg-white text-slate-900",
};

const typeToneClassNames = {
  in: {
    badge: "bg-brand-50 text-brand-700",
    dot: "bg-brand-700",
    quantity: "text-brand-700",
    avatar: "bg-brand-100 text-brand-800",
  },
  out: {
    badge: "bg-red-50 text-red-600",
    dot: "bg-red-500",
    quantity: "text-red-600",
    avatar: "bg-orange-100 text-orange-800",
  },
  adjust: {
    badge: "bg-sky-50 text-sky-700",
    dot: "bg-sky-600",
    quantity: "text-slate-600",
    avatar: "bg-slate-100 text-slate-700",
  },
};

function Filters({ filters, setFilters }) {
  function updateField(event) {
    setFilters((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  return (
    <section className="mb-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-end">
        <div className="grid flex-1 gap-3 md:grid-cols-2 xl:grid-cols-[minmax(280px,1fr)_180px_180px_auto]">
          <label className="block">
            <span className="mb-1.5 block text-[11px] font-bold text-slate-500">Tìm kiếm SKU/Sản phẩm</span>
            <span className="relative block">
              <Icon name="search" className="pointer-events-none absolute left-3.5 top-1/2 size-[18px] -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                name="query"
                value={filters.query}
                onChange={updateField}
                placeholder="Nhập tên hoặc mã..."
                className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-xs outline-none transition placeholder:text-slate-400 focus:border-brand-600 focus:ring-3 focus:ring-brand-600/10"
              />
            </span>
          </label>

          <label className="block">
            <span className="mb-1.5 block text-[11px] font-bold text-slate-500">Khoảng thời gian</span>
            <input
              type="date"
              name="date"
              value={filters.date}
              onChange={updateField}
              className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-600 outline-none focus:border-brand-600 focus:ring-3 focus:ring-brand-600/10"
            />
          </label>

          <label className="block">
            <span className="mb-1.5 block text-[11px] font-bold text-slate-500">Loại giao dịch</span>
            <select
              name="type"
              value={filters.type}
              onChange={updateField}
              className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-600 outline-none focus:border-brand-600 focus:ring-3 focus:ring-brand-600/10"
            >
              {typeOptions.map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </label>

          <button type="button" className="inline-flex h-11 items-center justify-center gap-2 self-end rounded-xl border border-slate-200 bg-slate-50 px-4 text-xs font-bold text-slate-600 transition hover:bg-slate-100">
            <Icon name="filter" className="size-4" />
            Lọc dữ liệu
          </button>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <button type="button" className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-brand-800 px-5 text-xs font-bold text-white shadow-[0_8px_24px_rgb(7_81_41/18%)] transition hover:bg-brand-900">
            <Icon name="plus" className="size-4" />
            Nhập kho
          </button>
          <button type="button" className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-xs font-bold text-slate-700 transition hover:bg-slate-50">
            <Icon name="renew" className="size-4" />
            Xuất/Điều chỉnh
          </button>
        </div>
      </div>
    </section>
  );
}

function SummaryCards() {
  return (
    <section className="mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {summaryCards.map((item) => (
        <article key={item.label} className={`rounded-2xl border p-4 shadow-sm ${cardToneClassNames[item.tone]}`}>
          <div className="flex items-center gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white/80">
              <Icon name={item.icon} className="size-6" />
            </span>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.12em] opacity-70">{item.label}</p>
              <h3 className="mt-1 text-2xl font-extrabold tracking-[-0.04em]">{item.value}</h3>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}

function InventoryTable({ rows }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1120px] text-left">
          <thead className="border-b border-slate-100 bg-slate-50">
            <tr className="text-[10px] uppercase tracking-[0.12em] text-slate-400">
              <th className="px-5 py-4 font-bold">Thời gian</th>
              <th className="px-4 py-4 font-bold">Người thực hiện</th>
              <th className="px-4 py-4 font-bold">Loại</th>
              <th className="px-4 py-4 font-bold">Sản phẩm</th>
              <th className="px-4 py-4 text-right font-bold">Số lượng</th>
              <th className="px-4 py-4 font-bold">Lý do</th>
              <th className="px-5 py-4 text-right font-bold">Tồn kho hiện tại</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {rows.map((log) => {
              const tone = typeToneClassNames[log.type];

              return (
                <tr key={log.id} className="group text-xs transition hover:bg-slate-50">
                  <td className="px-5 py-4 font-semibold text-slate-700">{log.time}</td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <span className={`grid size-8 shrink-0 place-items-center rounded-full text-[10px] font-extrabold ${tone.avatar}`}>
                        {log.initials}
                      </span>
                      <span className="font-semibold text-slate-700">{log.actor}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-bold ${tone.badge}`}>
                      <span className={`size-1.5 rounded-full ${tone.dot}`} />
                      {log.typeLabel}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <strong className="block text-sm text-slate-900 transition group-hover:text-brand-700">{log.product}</strong>
                    <span className="mt-1 block text-[11px] text-slate-400">SKU: {log.sku}</span>
                  </td>
                  <td className={`px-4 py-4 text-right text-sm font-extrabold ${tone.quantity}`}>{log.quantity}</td>
                  <td className="px-4 py-4 leading-5 text-slate-500">{log.reason}</td>
                  <td className="px-5 py-4 text-right text-sm font-extrabold text-slate-900">{log.currentStock}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col items-start justify-between gap-3 border-t border-slate-100 bg-slate-50 px-5 py-4 text-xs text-slate-500 sm:flex-row sm:items-center">
        <span>Hiển thị 1 - {rows.length} trong số 124 bản ghi</span>
        <div className="flex items-center gap-2">
          {["chevronLeft", "1", "2", "3", "chevronRight"].map((item) => (
            <button
              key={item}
              type="button"
              className={`grid size-9 place-items-center rounded-xl border text-xs font-bold transition ${item === "1" ? "border-brand-800 bg-brand-800 text-white" : "border-slate-200 bg-white text-slate-500 hover:bg-slate-100"}`}
              disabled={item === "chevronLeft"}
            >
              {item === "chevronLeft" || item === "chevronRight" ? <Icon name={item} className="size-4" /> : item}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function AdminInventoryLogPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [filters, setFilters] = useState({
    query: "",
    date: "",
    type: "all",
  });

  const filteredLogs = useMemo(() => {
    const normalizedQuery = filters.query.trim().toLowerCase();

    return inventoryLogs.filter((log) => {
      const matchQuery =
        !normalizedQuery ||
        log.product.toLowerCase().includes(normalizedQuery) ||
        log.sku.toLowerCase().includes(normalizedQuery) ||
        log.actor.toLowerCase().includes(normalizedQuery);
      const matchDate = !filters.date || log.date === filters.date;
      const matchType = filters.type === "all" || log.type === filters.type;

      return matchQuery && matchDate && matchType;
    });
  }, [filters]);

  return (
    <div className="min-h-screen bg-[#f6f8f6] text-slate-900">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} activeSection="inventory" />

      <div className="flex min-h-screen flex-col lg:ml-[272px]">
        <Topbar onMenuOpen={() => setSidebarOpen(true)} />

        <main className="flex-1 p-4 sm:p-6 xl:p-8">
          <div className="mx-auto max-w-[1500px]">
            <div className="mb-6 flex flex-col justify-between gap-4 xl:flex-row xl:items-end">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
                  <Link to="/admin/products" className="text-brand-700 no-underline transition hover:text-brand-900">Quản lý sản phẩm</Link>
                  <span>/</span>
                  <span>Kho hàng</span>
                </div>
                <h1 className="mt-2 text-2xl font-bold tracking-[-0.04em] text-slate-900 sm:text-3xl">Nhật ký Kho & Điều chỉnh</h1>
                <p className="mt-2 text-xs leading-5 text-slate-500 sm:text-sm">
                  Theo dõi lịch sử nhập kho, xuất kho và các điều chỉnh tồn kho cho từng SKU trong cửa hàng.
                </p>
              </div>

              <Link to="/admin/products" className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-xs font-bold text-slate-700 no-underline transition hover:bg-slate-50">
                <Icon name="chevronLeft" className="size-4" />
                Về quản lý sản phẩm
              </Link>
            </div>

            <Filters filters={filters} setFilters={setFilters} />
            <SummaryCards />
            <InventoryTable rows={filteredLogs} />
          </div>
        </main>

        <footer className="flex flex-col items-center justify-between gap-2 border-t border-slate-200 bg-white px-6 py-4 text-[10px] text-slate-400 sm:flex-row">
          <p>© 2026 GYM PRO Vietnam · Nhật ký kho bản UI mock</p>
          <div className="flex gap-5">
            <a href="#">Điều khoản</a>
            <a href="#">Hỗ trợ</a>
          </div>
        </footer>
      </div>
    </div>
  );
}
