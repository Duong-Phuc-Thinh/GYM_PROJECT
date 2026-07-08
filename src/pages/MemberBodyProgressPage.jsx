import { Navigate } from "react-router";
import MemberLayout from "../components/MemberLayout";
import { HeartIcon, TrendUpIcon } from "../components/Icons";
import { getSession } from "../lib/auth";

const metricCards = [
  {
    label: "Cân nặng hiện tại",
    value: "72.0",
    unit: "kg",
    note: "30 ngày qua",
    badge: "-1.5kg",
    icon: "⚖️",
    tone: "brand",
  },
  {
    label: "Chỉ số BMI",
    value: "23.5",
    unit: "",
    note: "Vùng an toàn (18.5 - 24.9)",
    badge: "Bình thường",
    icon: "🧮",
    tone: "blue",
  },
  {
    label: "Tỉ lệ mỡ (Body Fat)",
    value: "18.0",
    unit: "%",
    note: "Mục tiêu: 15%",
    badge: "-1%",
    icon: "💧",
    tone: "orange",
  },
  {
    label: "Vòng eo",
    value: "82.0",
    unit: "cm",
    note: "Lần đo cuối: 12/10/2023",
    badge: "-2cm",
    icon: "📏",
    tone: "slate",
  },
];

const weightTrend = [
  { label: "Tháng 5", value: 76.5 },
  { label: "Tháng 6", value: 75.8 },
  { label: "Tháng 7", value: 74.5 },
  { label: "Tháng 8", value: 74.2 },
  { label: "Tháng 9", value: 73.5 },
  { label: "Tháng 10", value: 72.0 },
];

const compositionTrend = [
  { label: "Tháng 7", bodyFat: 20.2, waist: 86 },
  { label: "Tháng 8", bodyFat: 19.5, waist: 85 },
  { label: "Tháng 9", bodyFat: 19.0, waist: 84 },
  { label: "Tháng 10", bodyFat: 18.0, waist: 82 },
];

const historyRows = [
  { date: "12/10/2023", weight: "72.0 kg", bmi: "23.5", bodyFat: "18.0 %", waist: "82 cm" },
  { date: "15/09/2023", weight: "73.5 kg", bmi: "24.0", bodyFat: "19.0 %", waist: "84 cm" },
  { date: "10/08/2023", weight: "74.2 kg", bmi: "24.2", bodyFat: "19.5 %", waist: "85 cm" },
];

const toneClassNames = {
  brand: "bg-brand-50 text-brand-700",
  blue: "bg-sky-50 text-sky-700",
  orange: "bg-orange-50 text-orange-700",
  slate: "bg-slate-100 text-slate-700",
};

function makeLinePath(data, getValue, width, height, padding, min, max) {
  const drawableWidth = width - padding * 2;
  const drawableHeight = height - padding * 2;
  const points = data.map((item, index) => {
    const x = padding + (index * drawableWidth) / (data.length - 1);
    const y = padding + ((max - getValue(item)) / (max - min)) * drawableHeight;
    return { x, y, item };
  });

  return {
    points,
    path: points.map((point, index) => `${index === 0 ? "M" : "L"} ${point.x.toFixed(1)} ${point.y.toFixed(1)}`).join(" "),
  };
}

function WeightChart() {
  const width = 720;
  const height = 300;
  const padding = 42;
  const min = 72;
  const max = 77;
  const { points, path } = makeLinePath(weightTrend, (item) => item.value, width, height, padding, min, max);
  const areaPath = `${path} L ${width - padding} ${height - padding} L ${padding} ${height - padding} Z`;
  const gridValues = [77, 76, 75, 74, 73, 72];

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-2 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold tracking-[-0.04em] text-slate-900">Xu hướng cân nặng</h2>
          <p className="mt-1 text-xs text-slate-500">Dữ liệu 6 tháng gần nhất</p>
        </div>
        <div className="flex gap-2">
          <button type="button" className="rounded-lg bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700">Tháng</button>
          <button type="button" className="rounded-lg px-3 py-1 text-xs font-bold text-slate-500 hover:bg-slate-50">Năm</button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <svg viewBox={`0 0 ${width} ${height}`} className="min-w-[620px]">
          {gridValues.map((value) => {
            const y = padding + ((max - value) / (max - min)) * (height - padding * 2);
            return (
              <g key={value}>
                <line x1={padding} x2={width - padding} y1={y} y2={y} stroke="#edf1ee" strokeWidth="1" />
                <text x="8" y={y + 4} className="fill-slate-400 text-[11px]">{value.toFixed(1)}</text>
              </g>
            );
          })}
          <path d={areaPath} fill="url(#weightArea)" />
          <path d={path} fill="none" stroke="#075129" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          {points.map((point) => (
            <g key={point.item.label}>
              <circle cx={point.x} cy={point.y} r="5" fill="white" stroke="#075129" strokeWidth="3" />
              <text x={point.x} y={height - 10} textAnchor="middle" className="fill-slate-500 text-[11px]">{point.item.label}</text>
            </g>
          ))}
          <defs>
            <linearGradient id="weightArea" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#075129" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#075129" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
}

function CompositionChart() {
  const width = 360;
  const height = 260;
  const padding = 36;
  const min = 0;
  const max = 90;
  const body = makeLinePath(compositionTrend, (item) => item.bodyFat, width, height, padding, min, max);
  const waist = makeLinePath(compositionTrend, (item) => item.waist, width, height, padding, min, max);
  const gridValues = [90, 70, 50, 30, 10];

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5">
        <h2 className="text-xl font-extrabold tracking-[-0.04em] text-slate-900">Thành phần cơ thể</h2>
        <p className="mt-1 text-xs text-slate-500">Body Fat & Vòng eo</p>
      </div>

      <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
        {gridValues.map((value) => {
          const y = padding + ((max - value) / (max - min)) * (height - padding * 2);
          return (
            <g key={value}>
              <line x1={padding} x2={width - padding} y1={y} y2={y} stroke="#edf1ee" strokeWidth="1" />
              <text x="8" y={y + 4} className="fill-slate-400 text-[10px]">{value}</text>
            </g>
          );
        })}
        <path d={waist.path} fill="none" stroke="#4c616c" strokeWidth="3" strokeDasharray="6 6" strokeLinecap="round" strokeLinejoin="round" />
        <path d={body.path} fill="none" stroke="#075129" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        {[...waist.points, ...body.points].map((point, index) => (
          <circle key={`${point.item.label}-${index}`} cx={point.x} cy={point.y} r="3.5" fill="white" stroke={index < waist.points.length ? "#4c616c" : "#075129"} strokeWidth="2" />
        ))}
        {compositionTrend.map((item, index) => {
          const x = padding + (index * (width - padding * 2)) / (compositionTrend.length - 1);
          return <text key={item.label} x={x} y={height - 8} textAnchor="middle" className="fill-slate-500 text-[10px]">{item.label}</text>;
        })}
      </svg>

      <div className="mt-4 flex items-center justify-center gap-5 text-xs">
        <span className="flex items-center gap-2 text-slate-500"><span className="size-2 rounded-full bg-brand-700" /> Body Fat (%)</span>
        <span className="flex items-center gap-2 text-slate-500"><span className="size-2 rounded-full bg-slate-500" /> Vòng eo (cm)</span>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-4 border-t border-slate-100 pt-4 text-center">
        <div>
          <p className="text-[11px] text-slate-400">Body Fat Avg</p>
          <p className="mt-1 text-sm font-bold text-brand-700">18.4%</p>
        </div>
        <div className="border-l border-slate-100">
          <p className="text-[11px] text-slate-400">Waist Avg</p>
          <p className="mt-1 text-sm font-bold text-slate-700">83.2cm</p>
        </div>
      </div>
    </section>
  );
}

function MetricCard({ item }) {
  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <span className={`grid size-10 place-items-center rounded-xl ${toneClassNames[item.tone]}`}>{item.icon}</span>
        <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-bold text-brand-700">
          <TrendUpIcon className="size-3 rotate-180" />
          {item.badge}
        </span>
      </div>
      <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">{item.label}</p>
      <p className="mt-1 text-3xl font-extrabold tracking-[-0.04em] text-slate-900">
        {item.value} {item.unit && <span className="text-sm font-semibold text-slate-500">{item.unit}</span>}
      </p>
      <p className="mt-3 text-[11px] font-semibold text-slate-400">{item.note}</p>
    </article>
  );
}

function MeasurementHistory() {
  return (
    <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:px-6">
        <h2 className="text-xl font-extrabold tracking-[-0.04em] text-slate-900">Lịch sử đo lường</h2>
        <button type="button" className="inline-flex items-center gap-2 text-xs font-bold text-brand-700 hover:underline">
          <span>⇩</span>
          Xuất báo cáo PDF
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left">
          <thead className="bg-slate-50 text-[10px] uppercase tracking-[0.12em] text-slate-400">
            <tr>
              <th className="px-6 py-3 font-bold">Ngày đo</th>
              <th className="px-6 py-3 font-bold">Cân nặng</th>
              <th className="px-6 py-3 font-bold">BMI</th>
              <th className="px-6 py-3 font-bold">Body Fat</th>
              <th className="px-6 py-3 font-bold">Vòng eo</th>
              <th className="px-6 py-3 text-right font-bold">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {historyRows.map((row) => (
              <tr key={row.date} className="text-xs transition hover:bg-slate-50">
                <td className="px-6 py-4 font-bold text-slate-900">{row.date}</td>
                <td className="px-6 py-4 text-slate-700">{row.weight}</td>
                <td className="px-6 py-4 text-slate-700">{row.bmi}</td>
                <td className="px-6 py-4 text-slate-700">{row.bodyFat}</td>
                <td className="px-6 py-4 text-slate-700">{row.waist}</td>
                <td className="px-6 py-4">
                  <div className="flex justify-end gap-2">
                    <button type="button" className="grid size-8 place-items-center rounded-lg text-slate-400 transition hover:bg-brand-50 hover:text-brand-700" aria-label={`Xem lần đo ${row.date}`}>👁</button>
                    <button type="button" className="grid size-8 place-items-center rounded-lg text-slate-400 transition hover:bg-red-50 hover:text-red-600" aria-label={`Xóa lần đo ${row.date}`}>🗑</button>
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

export default function MemberBodyProgressPage() {
  const session = getSession();

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  return (
    <MemberLayout activeKey="progress">
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-700">Theo dõi cơ thể</p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-[-0.05em] text-slate-900 sm:text-4xl">Tiến độ cơ thể</h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-500">Theo dõi các chỉ số sinh trắc học và thay đổi hình thể của bạn.</p>
        </div>

        <button type="button" className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-brand-800 px-5 text-xs font-bold text-white shadow-[0_8px_24px_rgb(7_81_41/18%)] transition hover:bg-brand-900">
          <HeartIconShim />
          Cập nhật chỉ số mới
        </button>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metricCards.map((item) => (
          <MetricCard key={item.label} item={item} />
        ))}
      </section>

      <section className="mt-6 grid gap-6 lg:grid-cols-3">
        <WeightChart />
        <CompositionChart />
      </section>

      <section className="mt-6">
        <MeasurementHistory />
      </section>
    </MemberLayout>
  );
}

function HeartIconShim() {
  return <HeartIcon className="size-4" />;
}
