import { useState } from "react";
import { Link, useParams } from "react-router";
import { Icon, Sidebar, Topbar } from "./AdminPage";

const member = {
  name: "Nguyễn Minh Anh",
  code: "HV000128",
  tier: "Hội viên Platinum",
};

const statCards = [
  { label: "Cân nặng hiện tại", value: "72.0", unit: "kg", icon: "trend", trend: "↓ 1.5kg", note: "30 ngày qua", tone: "brand" },
  { label: "Chỉ số BMI", value: "23.5", icon: "report", trend: "Bình thường", note: "Vùng an toàn 18.5 - 24.9", tone: "sky" },
  { label: "Tỉ lệ mỡ", value: "18.0", unit: "%", icon: "warning", trend: "↓ 1%", note: "Mục tiêu: 15%", tone: "amber" },
  { label: "Vòng eo", value: "82.0", unit: "cm", icon: "filter", trend: "↓ 2cm", note: "Lần đo cuối: 12/10/2023", tone: "violet" },
];

const weightTrend = [
  { label: "T5", value: 76.5 },
  { label: "T6", value: 75.8 },
  { label: "T7", value: 74.5 },
  { label: "T8", value: 74.2 },
  { label: "T9", value: 73.5 },
  { label: "T10", value: 72.0 },
];

const compositionTrend = [
  { label: "T7", bodyFat: 20.2, waist: 86 },
  { label: "T8", bodyFat: 19.5, waist: 85 },
  { label: "T9", bodyFat: 19.0, waist: 84 },
  { label: "T10", bodyFat: 18.0, waist: 82 },
];

const measurements = [
  { date: "12/10/2023", weight: "72.0 kg", bmi: "23.5", bodyFat: "18.0 %", waist: "82 cm" },
  { date: "15/09/2023", weight: "73.5 kg", bmi: "24.0", bodyFat: "19.0 %", waist: "84 cm" },
  { date: "10/08/2023", weight: "74.2 kg", bmi: "24.2", bodyFat: "19.5 %", waist: "85 cm" },
];

const tones = {
  brand: "bg-brand-50 text-brand-700",
  sky: "bg-sky-50 text-sky-700",
  amber: "bg-amber-50 text-amber-700",
  violet: "bg-violet-50 text-violet-700",
};

function StatCard({ card }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_1px_3px_rgb(15_23_42/3%)]">
      <div className="mb-5 flex items-start justify-between gap-4">
        <span className={`grid size-11 place-items-center rounded-xl ${tones[card.tone]}`}>
          <Icon name={card.icon} className="size-5" />
        </span>
        <span className="rounded-full bg-brand-50 px-2.5 py-1 text-[10px] font-bold text-brand-700">{card.trend}</span>
      </div>
      <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">{card.label}</p>
      <p className="mt-1 text-2xl font-bold tracking-[-0.04em] text-slate-900">
        {card.value} {card.unit && <span className="text-xs font-semibold text-slate-400">{card.unit}</span>}
      </p>
      <p className="mt-3 text-[11px] text-slate-400">{card.note}</p>
    </article>
  );
}

function WeightChart() {
  const min = 71;
  const max = 77;
  const points = weightTrend.map((item, index) => {
    const x = 35 + index * 95;
    const y = 190 - ((item.value - min) / (max - min)) * 145;
    return { ...item, x, y };
  });
  const path = points.map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`).join(" ");

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_1px_3px_rgb(15_23_42/3%)] lg:col-span-2">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-slate-900">Xu hướng cân nặng</h2>
          <p className="mt-1 text-[11px] text-slate-400">Dữ liệu 6 tháng gần nhất</p>
        </div>
        <div className="flex rounded-xl bg-slate-100 p-1">
          <button type="button" className="rounded-lg bg-white px-3 py-1.5 text-[11px] font-bold text-brand-700 shadow-sm">Tháng</button>
          <button type="button" className="rounded-lg px-3 py-1.5 text-[11px] font-bold text-slate-400">Năm</button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <svg viewBox="0 0 540 230" className="h-[230px] min-w-[540px] w-full">
          {[40, 85, 130, 175].map((y) => (
            <line key={y} x1="30" x2="520" y1={y} y2={y} stroke="#eef2ef" strokeWidth="1" />
          ))}
          <path d={`${path} L ${points.at(-1).x} 205 L ${points[0].x} 205 Z`} fill="rgba(7,81,41,0.08)" />
          <path d={path} fill="none" stroke="#075129" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          {points.map((point) => (
            <g key={point.label}>
              <circle cx={point.x} cy={point.y} r="5" fill="white" stroke="#075129" strokeWidth="3" />
              <text x={point.x} y={point.y - 12} textAnchor="middle" className="fill-slate-500 text-[10px] font-bold">{point.value}</text>
              <text x={point.x} y="222" textAnchor="middle" className="fill-slate-400 text-[10px] font-semibold">{point.label}</text>
            </g>
          ))}
        </svg>
      </div>
    </article>
  );
}

function CompositionChart() {
  const maxFat = 21;
  const minFat = 17;
  const points = compositionTrend.map((item, index) => {
    const x = 40 + index * 105;
    const fatY = 172 - ((item.bodyFat - minFat) / (maxFat - minFat)) * 120;
    const waistY = 172 - ((item.waist - 80) / 8) * 120;
    return { ...item, x, fatY, waistY };
  });
  const fatPath = points.map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.fatY}`).join(" ");
  const waistPath = points.map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.waistY}`).join(" ");

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_1px_3px_rgb(15_23_42/3%)]">
      <div className="mb-6">
        <h2 className="text-base font-bold text-slate-900">Thành phần cơ thể</h2>
        <p className="mt-1 text-[11px] text-slate-400">Body Fat & vòng eo</p>
      </div>
      <svg viewBox="0 0 380 210" className="h-[220px] w-full">
        {[50, 90, 130, 170].map((y) => (
          <line key={y} x1="30" x2="360" y1={y} y2={y} stroke="#eef2ef" strokeWidth="1" />
        ))}
        <path d={fatPath} fill="none" stroke="#075129" strokeWidth="3" strokeLinecap="round" />
        <path d={waistPath} fill="none" stroke="#4c616c" strokeWidth="3" strokeDasharray="7 7" strokeLinecap="round" />
        {points.map((point) => (
          <g key={point.label}>
            <circle cx={point.x} cy={point.fatY} r="4" fill="#075129" />
            <circle cx={point.x} cy={point.waistY} r="4" fill="#4c616c" />
            <text x={point.x} y="202" textAnchor="middle" className="fill-slate-400 text-[10px] font-semibold">{point.label}</text>
          </g>
        ))}
      </svg>
      <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4 text-center">
        <div>
          <p className="text-[10px] text-slate-400">Body Fat Avg</p>
          <p className="text-sm font-bold text-brand-700">18.4%</p>
        </div>
        <div>
          <p className="text-[10px] text-slate-400">Waist Avg</p>
          <p className="text-sm font-bold text-slate-600">83.2cm</p>
        </div>
      </div>
    </article>
  );
}

function MeasurementsTable() {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_1px_3px_rgb(15_23_42/3%)]">
      <div className="flex flex-col justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:px-6">
        <div>
          <h2 className="text-base font-bold text-slate-900">Lịch sử đo lường</h2>
          <p className="mt-1 text-[11px] text-slate-400">Các lần cập nhật chỉ số gần nhất</p>
        </div>
        <button type="button" className="inline-flex items-center gap-2 text-xs font-bold text-brand-700 hover:underline">
          <Icon name="download" className="size-4" />
          Xuất báo cáo PDF
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left">
          <thead className="bg-slate-50 text-[10px] uppercase tracking-[0.08em] text-slate-400">
            <tr>
              <th className="px-6 py-3 font-semibold">Ngày đo</th>
              <th className="px-5 py-3 font-semibold">Cân nặng</th>
              <th className="px-5 py-3 font-semibold">BMI</th>
              <th className="px-5 py-3 font-semibold">Body Fat</th>
              <th className="px-5 py-3 font-semibold">Vòng eo</th>
              <th className="px-6 py-3 text-right font-semibold">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {measurements.map((item) => (
              <tr key={item.date} className="text-xs transition hover:bg-slate-50">
                <td className="px-6 py-4 font-bold text-slate-800">{item.date}</td>
                <td className="px-5 py-4 text-slate-600">{item.weight}</td>
                <td className="px-5 py-4 text-slate-600">{item.bmi}</td>
                <td className="px-5 py-4 text-slate-600">{item.bodyFat}</td>
                <td className="px-5 py-4 text-slate-600">{item.waist}</td>
                <td className="px-6 py-4">
                  <div className="flex justify-end gap-1">
                    <button type="button" className="grid size-8 place-items-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-brand-700" aria-label="Xem chi tiết">
                      <Icon name="view" className="size-4" />
                    </button>
                    <button type="button" className="grid size-8 place-items-center rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-600" aria-label="Xóa">
                      <Icon name="trash" className="size-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function AdminMemberBodyProgressPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { memberId } = useParams();
  const displayCode = memberId ? decodeURIComponent(memberId) : member.code;

  return (
    <div className="min-h-screen bg-[#f6f8f6] text-slate-900">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} activeSection="members" />
      <div className="flex min-h-screen flex-col lg:ml-[272px]">
        <Topbar onMenuOpen={() => setSidebarOpen(true)} />

        <main className="flex-1 p-4 sm:p-6 xl:p-8">
          <div className="mx-auto max-w-[1500px]">
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-slate-400">
                  <Link to="/admin/members" className="font-semibold text-slate-500 no-underline hover:text-brand-700">Hội viên</Link>
                  <Icon name="chevronRight" className="size-4" />
                  <Link to={`/admin/members/${encodeURIComponent(displayCode)}`} className="font-semibold text-slate-500 no-underline hover:text-brand-700">{displayCode}</Link>
                  <Icon name="chevronRight" className="size-4" />
                  <span className="font-bold text-slate-800">Tiến độ cơ thể</span>
                </div>
                <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-brand-700">{member.name} · {member.tier}</p>
                <h1 className="mt-1 text-2xl font-bold tracking-[-0.04em] text-slate-900 sm:text-3xl">Tiến độ cơ thể</h1>
                <p className="mt-2 text-xs text-slate-500 sm:text-sm">Theo dõi các chỉ số sinh trắc học và thay đổi hình thể của hội viên.</p>
              </div>

              <button type="button" className="inline-flex h-10 w-fit items-center gap-2 rounded-xl bg-brand-800 px-4 text-xs font-bold text-white shadow-[0_6px_18px_rgb(7_81_41/18%)] transition hover:bg-brand-900">
                <Icon name="plus" className="size-4" />
                Cập nhật chỉ số mới
              </button>
            </div>

            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {statCards.map((card) => <StatCard key={card.label} card={card} />)}
            </section>

            <section className="mt-5 grid gap-5 lg:grid-cols-3">
              <WeightChart />
              <CompositionChart />
            </section>

            <div className="mt-5">
              <MeasurementsTable />
            </div>
          </div>
        </main>

        <footer className="flex flex-col items-center justify-between gap-2 border-t border-slate-200 bg-white px-6 py-4 text-[10px] text-slate-400 sm:flex-row">
          <p>© 2026 GYM PRO Vietnam · Phiên bản 2.1.0</p>
          <div className="flex gap-5">
            <a href="#">Điều khoản</a>
            <a href="#">Hỗ trợ</a>
          </div>
        </footer>
      </div>
    </div>
  );
}
