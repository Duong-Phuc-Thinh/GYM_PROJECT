import { useState } from "react";
import { Icon, Sidebar, Topbar } from "./AdminPage";

const ranges = ["Hôm nay", "7 ngày", "30 ngày", "Tháng", "Tùy chỉnh"];

const summaryCards = [
  {
    label: "Tổng doanh thu",
    value: "450.000.000",
    unit: "VNĐ",
    change: "+12%",
    note: "so với tháng trước",
    icon: "payment",
    tone: "brand",
    positive: true,
  },
  {
    label: "Hội viên mới",
    value: "128",
    unit: "Người",
    change: "+5%",
    note: "so với tháng trước",
    icon: "addUser",
    tone: "sky",
    positive: true,
  },
  {
    label: "Tỷ lệ Check-in",
    value: "85%",
    unit: "Lượt",
    change: "+2%",
    note: "so với tháng trước",
    icon: "checkin",
    tone: "amber",
    positive: true,
  },
  {
    label: "Sản phẩm bán ra",
    value: "542",
    unit: "SP",
    change: "-3%",
    note: "so với tháng trước",
    icon: "box",
    tone: "red",
    positive: false,
  },
];

const toneClassNames = {
  brand: "border-brand-100 bg-brand-50 text-brand-800",
  sky: "border-sky-100 bg-sky-50 text-sky-700",
  amber: "border-amber-100 bg-amber-50 text-amber-700",
  red: "border-red-100 bg-red-50 text-red-700",
};

const revenueBars = [
  { label: "Tuần 1", value: "120M", height: 40 },
  { label: "Tuần 2", value: "180M", height: 65 },
  { label: "Tuần 3", value: "250M", height: 85, active: true },
  { label: "Tuần 4", value: "150M", height: 55 },
  { label: "Tuần 5", value: "210M", height: 75 },
  { label: "Tuần 6", value: "280M", height: 90 },
];

const peakHours = [
  ["06:00", 20],
  ["07:00", 15],
  ["08:00", 30],
  ["10:00", 60],
  ["12:00", 95],
  ["14:00", 100],
  ["16:00", 80],
  ["18:00", 50],
  ["20:00", 30],
  ["21:00", 70],
  ["22:00", 90],
  ["23:00", 40],
];

const lowStockItems = [
  { name: "Whey Protein Gold Standard", category: "Thực phẩm bổ sung", stock: "Còn 2 hũ", limit: "Hạn mức: 10 hũ", level: "critical" },
  { name: "Găng tay tập GYM - Size L", category: "Phụ kiện", stock: "Còn 5 đôi", limit: "Hạn mức: 15 đôi", level: "warning" },
  { name: "Nước khoáng đóng chai 500ml", category: "Nước giải khát", stock: "Còn 24 chai", limit: "Hạn mức: 100 chai", level: "warning" },
];

const topProducts = [
  { name: "Whey Protein Gold Standard", category: "Thực phẩm bổ sung", sold: 142, revenue: "213.000.000", status: "Còn hàng", low: false },
  { name: "Creatine Monohydrate", category: "Thực phẩm bổ sung", sold: 86, revenue: "51.600.000", status: "Còn hàng", low: false },
  { name: "Bình lắc Shaker Pro", category: "Phụ kiện", sold: 65, revenue: "16.250.000", status: "Còn hàng", low: false },
  { name: "Găng tay tập GYM", category: "Phụ kiện", sold: 48, revenue: "14.400.000", status: "Sắp hết", low: true },
  { name: "Nước điện giải Revive", category: "Nước giải khát", sold: 215, revenue: "4.300.000", status: "Còn hàng", low: false },
];

function SummaryCards() {
  return (
    <section className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {summaryCards.map((item) => (
        <article key={item.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
          <div className="mb-4 flex items-start justify-between gap-3">
            <span className={`grid size-11 place-items-center rounded-xl border ${toneClassNames[item.tone]}`}>
              <Icon name={item.icon} className="size-5" />
            </span>
            <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-extrabold ${item.positive ? "bg-brand-50 text-brand-700" : "bg-red-50 text-red-600"}`}>
              {item.change}
              <Icon name="trend" className={`size-3.5 ${item.positive ? "" : "rotate-90"}`} />
            </span>
          </div>
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">{item.label}</p>
          <h3 className="mt-2 text-2xl font-extrabold tracking-[-0.04em] text-slate-900">
            {item.value} <span className="text-sm font-semibold text-slate-400">{item.unit}</span>
          </h3>
          <p className="mt-2 text-xs text-slate-400">{item.note}</p>
        </article>
      ))}
    </section>
  );
}

function RevenueChart() {
  return (
    <section className="col-span-12 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-8">
      <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-base font-extrabold text-slate-900">Biểu đồ Doanh thu & Tăng trưởng</h2>
          <p className="mt-1 text-xs text-slate-400">So sánh doanh thu theo từng tuần trong kỳ báo cáo.</p>
        </div>
        <div className="flex gap-4 text-[11px] font-bold text-slate-500">
          <span className="inline-flex items-center gap-2"><span className="size-3 rounded-full bg-brand-800" /> Tháng này</span>
          <span className="inline-flex items-center gap-2"><span className="size-3 rounded-full bg-slate-200" /> Tháng trước</span>
        </div>
      </div>

      <div className="relative h-[300px] overflow-hidden rounded-2xl bg-gradient-to-b from-slate-50 to-white px-4 pt-10">
        <div className="absolute inset-x-4 top-10 flex h-[220px] flex-col justify-between">
          {[0, 1, 2, 3].map((item) => <span key={item} className="h-px bg-slate-200/80" />)}
        </div>
        <div className="relative z-10 flex h-[220px] items-end justify-between gap-3 sm:gap-5">
          {revenueBars.map((bar) => (
            <div key={bar.label} className="group flex flex-1 flex-col items-center justify-end">
              <span className="mb-2 rounded-lg bg-slate-900 px-2 py-1 text-[10px] font-bold text-white opacity-0 shadow-lg transition group-hover:opacity-100">{bar.value}</span>
              <span
                className={`w-full rounded-t-xl transition-all group-hover:opacity-80 ${bar.active ? "bg-brand-800" : "bg-brand-700/20"}`}
                style={{ height: `${bar.height}%` }}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 grid grid-cols-6 gap-3 text-center text-[11px] font-bold text-slate-400">
        {revenueBars.map((bar) => <span key={bar.label}>{bar.label}</span>)}
      </div>
    </section>
  );
}

function PopularPlans() {
  return (
    <section className="col-span-12 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-4">
      <h2 className="text-base font-extrabold text-slate-900">Gói tập phổ biến</h2>
      <div className="my-7 flex justify-center">
        <div
          className="relative grid size-48 place-items-center rounded-full"
          style={{ background: "conic-gradient(#075129 0 65%, #4c616c 65% 85%, #cfe6f2 85% 100%)" }}
        >
          <div className="grid size-32 place-items-center rounded-full bg-white text-center shadow-inner">
            <div>
              <p className="text-3xl font-extrabold tracking-[-0.06em] text-slate-900">65%</p>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-slate-400">Gold Plan</p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {[
          ["bg-brand-800", "Gói Gold (12 tháng)", "65%"],
          ["bg-slate-600", "Gói Silver (6 tháng)", "20%"],
          ["bg-sky-100", "Gói Basic (1 tháng)", "15%"],
        ].map(([dot, label, value]) => (
          <div key={label} className="flex items-center justify-between gap-3 text-sm">
            <span className="inline-flex items-center gap-2 font-semibold text-slate-600"><span className={`size-3 rounded-full ${dot}`} />{label}</span>
            <strong className="text-slate-900">{value}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}

function PeakHours() {
  return (
    <section className="col-span-12 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-6">
      <h2 className="mb-5 text-base font-extrabold text-slate-900">Khung giờ hoạt động cao điểm</h2>
      <div className="flex h-44 items-end gap-2">
        {peakHours.map(([hour, height]) => (
          <div key={hour} className="group flex flex-1 flex-col items-center justify-end">
            <span className="mb-1 rounded bg-slate-900 px-1.5 py-1 text-[9px] font-bold text-white opacity-0 transition group-hover:opacity-100">{hour}</span>
            <span className={`w-full rounded-t-md ${height >= 90 ? "bg-brand-800" : height >= 60 ? "bg-brand-700/60" : "bg-brand-700/20"}`} style={{ height: `${height}%` }} />
          </div>
        ))}
      </div>
      <div className="mt-3 flex justify-between text-[10px] font-bold text-slate-400">
        <span>06:00</span><span>08:00</span><span>10:00</span><span>12:00</span><span>14:00</span><span>16:00</span><span>18:00</span><span>20:00</span><span>22:00</span>
      </div>
      <div className="mt-5 flex gap-3 rounded-2xl bg-brand-50 p-4 text-brand-900">
        <Icon name="help" className="mt-0.5 size-5 shrink-0" />
        <p className="text-xs leading-5">
          Khung giờ vàng từ <strong>17:00 - 19:00</strong> tăng 15% so với tuần trước. Cân nhắc bố trí thêm PT trực ca.
        </p>
      </div>
    </section>
  );
}

function LowStockWarning() {
  return (
    <section className="col-span-12 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-6">
      <div className="mb-5 flex items-center justify-between gap-4">
        <h2 className="text-base font-extrabold text-slate-900">Cảnh báo Tồn kho thấp</h2>
        <button type="button" className="text-xs font-extrabold text-brand-700 transition hover:text-brand-900">Xem tất cả</button>
      </div>
      <div className="space-y-3">
        {lowStockItems.map((item) => {
          const critical = item.level === "critical";
          return (
            <article key={item.name} className={`flex items-center justify-between gap-4 rounded-2xl border p-4 ${critical ? "border-red-100 bg-red-50/60" : "border-slate-100 bg-white"}`}>
              <div className="flex min-w-0 items-center gap-3">
                <span className={`grid size-11 shrink-0 place-items-center rounded-xl ${critical ? "bg-red-100 text-red-600" : "bg-amber-50 text-amber-700"}`}>
                  <Icon name={critical ? "warning" : "box"} className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-extrabold text-slate-900">{item.name}</p>
                  <p className="mt-1 text-xs text-slate-400">Loại: {item.category}</p>
                </div>
              </div>
              <div className="shrink-0 text-right">
                <p className={`text-sm font-extrabold ${critical ? "text-red-600" : "text-amber-700"}`}>{item.stock}</p>
                <p className="mt-1 text-[10px] text-slate-400">{item.limit}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function TopProductsTable() {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between gap-4 border-b border-slate-100 p-5">
        <h2 className="text-base font-extrabold text-slate-900">Top Sản phẩm bán chạy</h2>
        <div className="flex gap-2">
          <button type="button" className="grid size-9 place-items-center rounded-xl border border-slate-200 text-slate-500 transition hover:bg-slate-50"><Icon name="filter" className="size-4" /></button>
          <button type="button" className="grid size-9 place-items-center rounded-xl border border-slate-200 text-slate-500 transition hover:bg-slate-50"><Icon name="trend" className="size-4" /></button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[860px] text-left">
          <thead className="border-b border-slate-100 bg-slate-50">
            <tr className="text-[10px] uppercase tracking-[0.12em] text-slate-400">
              <th className="px-5 py-4 font-bold">Tên sản phẩm</th>
              <th className="px-4 py-4 font-bold">Danh mục</th>
              <th className="px-4 py-4 text-right font-bold">Số lượng bán</th>
              <th className="px-4 py-4 text-right font-bold">Doanh thu (VNĐ)</th>
              <th className="px-5 py-4 font-bold">Trạng thái</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {topProducts.map((product) => (
              <tr key={product.name} className="text-sm transition hover:bg-slate-50">
                <td className="px-5 py-4 font-extrabold text-slate-900">{product.name}</td>
                <td className="px-4 py-4 text-slate-500">{product.category}</td>
                <td className="px-4 py-4 text-right font-bold text-slate-700">{product.sold}</td>
                <td className="px-4 py-4 text-right font-extrabold text-slate-900">{product.revenue}</td>
                <td className="px-5 py-4">
                  <span className={`inline-flex rounded-full px-3 py-1.5 text-[11px] font-bold ${product.low ? "bg-red-50 text-red-600" : "bg-brand-50 text-brand-700"}`}>
                    {product.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-col items-start justify-between gap-3 border-t border-slate-100 bg-slate-50 px-5 py-4 text-xs text-slate-500 sm:flex-row sm:items-center">
        <span>Hiển thị 5 / 24 sản phẩm</span>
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

export default function AdminReportsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeRange, setActiveRange] = useState("30 ngày");

  return (
    <div className="min-h-screen bg-[#f6f8f6] text-slate-900">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} activeSection="reports" />

      <div className="flex min-h-screen flex-col lg:ml-[272px]">
        <Topbar onMenuOpen={() => setSidebarOpen(true)} />

        <main className="flex-1 p-4 sm:p-6 xl:p-8">
          <div className="mx-auto max-w-[1500px]">
            <div className="mb-6 flex flex-col justify-between gap-4 xl:flex-row xl:items-end">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-brand-700">Phân tích vận hành</p>
                <h1 className="mt-1 text-2xl font-bold tracking-[-0.04em] text-slate-900 sm:text-3xl">Báo cáo & Phân tích</h1>
                <p className="mt-2 text-xs leading-5 text-slate-500 sm:text-sm">
                  Tổng quan hiệu quả hoạt động kinh doanh, hội viên, check-in và sản phẩm của GYM PRO.
                </p>
              </div>

              <div className="flex flex-col gap-2 lg:flex-row lg:items-center">
                <div className="flex overflow-hidden rounded-2xl border border-slate-200 bg-white p-1">
                  {ranges.map((range) => {
                    const active = activeRange === range;
                    return (
                      <button
                        key={range}
                        type="button"
                        onClick={() => setActiveRange(range)}
                        className={`h-9 whitespace-nowrap rounded-xl px-3 text-[11px] font-extrabold transition ${active ? "bg-brand-800 text-white shadow-sm" : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"}`}
                      >
                        {range}
                      </button>
                    );
                  })}
                </div>

                <button type="button" className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-brand-800 px-5 text-xs font-bold text-white shadow-[0_8px_24px_rgb(7_81_41/18%)] transition hover:bg-brand-900">
                  <Icon name="download" className="size-4" />
                  Xuất báo cáo
                </button>
              </div>
            </div>

            <SummaryCards />

            <div className="mb-6 grid grid-cols-12 gap-4">
              <RevenueChart />
              <PopularPlans />
            </div>

            <div className="mb-6 grid grid-cols-12 gap-4">
              <PeakHours />
              <LowStockWarning />
            </div>

            <TopProductsTable />
          </div>
        </main>

        <footer className="flex flex-col items-center justify-between gap-2 border-t border-slate-200 bg-white px-6 py-4 text-[10px] text-slate-400 sm:flex-row">
          <p>© 2026 GYM PRO Vietnam · Báo cáo phân tích bản UI mock</p>
          <div className="flex gap-5">
            <a href="#">Điều khoản</a>
            <a href="#">Hỗ trợ</a>
          </div>
        </footer>
      </div>
    </div>
  );
}
