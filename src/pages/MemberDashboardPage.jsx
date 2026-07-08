import { Link, Navigate } from "react-router";
import MemberLayout from "../components/MemberLayout";
import {
  ArrowRightIcon,
  CalendarIcon,
  ClockIcon,
  DumbbellIcon,
  FireIcon,
  HeartIcon,
  SparkleIcon,
  TrendUpIcon,
} from "../components/Icons";
import { getSession } from "../lib/auth";

const stats = [
  { label: "Gói tập", value: "Platinum", detail: "Còn 112 ngày", icon: SparkleIcon, color: "from-brand-100 to-brand-200", iconColor: "text-brand-700" },
  { label: "Buổi tập tuần này", value: "4/5", detail: "Đã hoàn thành 80%", icon: DumbbellIcon, color: "from-emerald-100 to-emerald-200", iconColor: "text-emerald-700" },
  { label: "Calo hôm nay", value: "1.850", detail: "Mục tiêu kcal/ngày", icon: FireIcon, color: "from-amber-100 to-amber-200", iconColor: "text-amber-600" },
  { label: "Tiến độ", value: "-1.5kg", detail: "So với tháng trước", icon: TrendUpIcon, color: "from-blue-100 to-blue-200", iconColor: "text-blue-600" },
];

const schedule = [
  { day: "Thứ 2", time: "18:30", className: "Strength Foundation", trainer: "PT Quốc Bảo", status: "Đã đặt lịch", statusColor: "bg-brand-50 text-brand-700 border-brand-200" },
  { day: "Thứ 4", time: "19:00", className: "Yoga Flow", trainer: "PT Minh Anh", status: "Còn 1 ngày", statusColor: "bg-amber-50 text-amber-700 border-amber-200" },
  { day: "Thứ 6", time: "18:00", className: "HIIT Burn", trainer: "PT Tuấn Kiệt", status: "Sắp diễn ra", statusColor: "bg-blue-50 text-blue-700 border-blue-200" },
];

const meals = [
  { name: "Protein", value: "135g", percent: 78, barClass: "bar-protein", emoji: "🥩" },
  { name: "Carb", value: "210g", percent: 64, barClass: "bar-carb", emoji: "🍚" },
  { name: "Fat", value: "52g", percent: 58, barClass: "bar-fat", emoji: "🥑" },
];

const progress = [
  { label: "Cân nặng", value: "68.5kg", change: "-1.5kg", positive: true, icon: TrendUpIcon },
  { label: "BMI", value: "22.4", change: "Tốt", positive: true, icon: HeartIcon },
  { label: "Mỡ cơ thể", value: "18.2%", change: "-2.1%", positive: true, icon: FireIcon },
];

const recentActivities = [
  { action: "Hoàn thành buổi tập", detail: "Strength Foundation", time: "Hôm qua, 19:30", icon: DumbbellIcon },
  { action: "Đặt lịch mới", detail: "Yoga Flow - Thứ 4", time: "2 ngày trước", icon: CalendarIcon },
  { action: "Cập nhật chỉ số", detail: "Cân nặng: 68.5kg", time: "3 ngày trước", icon: TrendUpIcon },
];

export default function MemberDashboardPage() {
  const session = getSession();

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  const currentHour = new Date().getHours();
  const greeting = currentHour < 12 ? "Chào buổi sáng" : currentHour < 18 ? "Chào buổi chiều" : "Chào buổi tối";

  return (
    <MemberLayout activeKey="dashboard">
      <div className="mb-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-700">Trang dashboard chính</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-[-0.05em] text-slate-900 sm:text-4xl">Tổng quan hội viên</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-500">Theo dõi nhanh gói tập, lịch tập, calo, dinh dưỡng và tiến độ cơ thể của bạn.</p>
      </div>

      <section className="member-hero-bg overflow-hidden rounded-[28px] animated-gradient text-white shadow-[0_24px_60px_rgb(7_81_41/18%)] animate-fade-in-up">
        <div className="relative grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.25fr_0.75fr] lg:p-10">
          <div className="pointer-events-none absolute left-[60%] top-[20%] size-2 rounded-full bg-white/20 animate-float" />
          <div className="pointer-events-none absolute left-[75%] top-[60%] size-1.5 rounded-full bg-white/15 animate-float delay-300" />
          <div className="pointer-events-none absolute left-[30%] top-[80%] size-2.5 rounded-full bg-white/10 animate-float delay-600" />

          <div className="relative z-10">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-200 backdrop-blur-sm">
              <SparkleIcon className="size-3" />
              {greeting}
            </div>
            <h2 className="max-w-2xl text-[clamp(30px,5vw,52px)] font-extrabold leading-[1.05] tracking-[-0.055em]">
              {session.fullName} 👋
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-white/75">
              Đây là dashboard chính của hội viên. Các mục ở sidebar sẽ mở từng giao diện riêng để bạn test luồng hội viên.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#schedule" className="group inline-flex h-11 items-center gap-2 rounded-xl bg-white px-5 text-sm font-bold text-brand-900 no-underline shadow-[0_4px_20px_rgb(0_0_0/10%)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgb(0_0_0/15%)]">
                Xem lịch tập
                <ArrowRightIcon className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <Link to="/member/nutrition" className="inline-flex h-11 items-center rounded-xl border border-white/20 bg-white/10 px-5 text-sm font-bold text-white no-underline backdrop-blur-sm transition-all duration-300 hover:bg-white/20">
                Tính calo
              </Link>
            </div>
          </div>

          <div id="package" className="relative z-10 rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur-sm animate-slide-in-right delay-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-white/50">Gói hiện tại</p>
                <h2 className="mt-2 text-2xl font-extrabold">Platinum 06 tháng</h2>
              </div>
              <span className="flex items-center gap-1.5 rounded-full bg-emerald-300 px-3 py-1 text-[11px] font-extrabold text-brand-900 shadow-[0_2px_8px_rgb(110_231_183/30%)]">
                <span className="size-1.5 rounded-full bg-brand-800 animate-pulse" />
                Đang hoạt động
              </span>
            </div>
            <div className="mt-6 rounded-2xl bg-white p-4 text-slate-900 shadow-[0_4px_16px_rgb(0_0_0/5%)]">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>Tiến độ gói tập</span>
                <span className="font-bold text-brand-700">72%</span>
              </div>
              <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full rounded-full bg-gradient-to-r from-brand-800 to-brand-600 animate-progress-fill progress-bar-animated" style={{ width: "72%" }} />
              </div>
              <div className="mt-3 flex items-center justify-between">
                <p className="text-xs text-slate-500">Ngày kết thúc dự kiến: <strong className="text-slate-900">16/04/2025</strong></p>
                <ClockIcon className="size-3.5 text-slate-400" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item, index) => {
          const Icon = item.icon;
          return (
            <article key={item.label} className="card-hover-lift group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white/90 p-5 shadow-sm backdrop-blur-sm animate-fade-in-up" style={{ animationDelay: `${0.3 + index * 0.1}s` }}>
              <div className={`absolute -right-4 -top-4 size-20 rounded-full bg-gradient-to-br ${item.color} opacity-40 blur-2xl transition-opacity duration-500 group-hover:opacity-60`} />
              <div className="relative flex items-start justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-400">{item.label}</p>
                  <p className="mt-3 text-3xl font-extrabold tracking-[-0.04em] text-slate-900">{item.value}</p>
                  <p className="mt-1 text-xs text-slate-500">{item.detail}</p>
                </div>
                <span className={`grid size-10 place-items-center rounded-xl bg-gradient-to-br ${item.color} ${item.iconColor} shadow-sm transition-transform duration-300 group-hover:scale-110`}>
                  <Icon className="size-5" />
                </span>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <section id="schedule" className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white/90 p-5 shadow-sm backdrop-blur-sm animate-fade-in-up delay-500 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-brand-100 to-brand-200 text-brand-700 shadow-sm">
                <CalendarIcon className="size-5" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-700">Lịch tập</p>
                <h2 className="text-xl font-extrabold tracking-[-0.04em] sm:text-2xl">Tuần này</h2>
              </div>
            </div>
            <span className="flex items-center gap-1.5 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700 shadow-sm">
              <span className="size-1.5 rounded-full bg-brand-600" />
              3 buổi đã đặt
            </span>
          </div>

          <div className="mt-5 overflow-hidden rounded-2xl border border-slate-100/80">
            {schedule.map((item, index) => (
              <div key={`${item.day}-${item.time}`} className={`schedule-row grid gap-3 p-4 sm:grid-cols-[90px_80px_1fr_120px] sm:items-center ${index !== schedule.length - 1 ? "border-b border-slate-100/80" : ""}`}>
                <span className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <span className="hidden size-1.5 rounded-full bg-brand-600 sm:block" />
                  {item.day}
                </span>
                <span className="text-sm font-semibold text-brand-700">{item.time}</span>
                <span>
                  <span className="block text-sm font-bold text-slate-900">{item.className}</span>
                  <span className="block text-xs text-slate-500">{item.trainer}</span>
                </span>
                <span className={`w-fit rounded-full border px-3 py-1 text-xs font-bold ${item.statusColor}`}>{item.status}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="nutrition" className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white/90 p-5 shadow-sm backdrop-blur-sm animate-fade-in-up delay-600 sm:p-6">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-amber-100 to-amber-200 text-amber-600 shadow-sm">
              <FireIcon className="size-5" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-700">Dinh dưỡng & calo</p>
              <h2 className="text-xl font-extrabold tracking-[-0.04em] sm:text-2xl">Mục tiêu hôm nay</h2>
            </div>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-[150px_1fr] sm:items-center lg:grid-cols-1 xl:grid-cols-[150px_1fr]">
            <div className="donut-shadow mx-auto grid size-[150px] place-items-center rounded-full" style={{ background: "conic-gradient(#075129 0 68%, #e2e8f0 68% 100%)" }}>
              <div className="grid size-[112px] place-items-center rounded-full bg-white text-center shadow-inner">
                <span>
                  <span className="block text-3xl font-extrabold tracking-[-0.04em] text-gradient">68%</span>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">Hoàn thành</span>
                </span>
              </div>
            </div>
            <div className="space-y-4">
              {meals.map((item) => (
                <div key={item.name}>
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="flex items-center gap-1.5">
                      <span>{item.emoji}</span>
                      {item.name}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-brand-700">{item.value}</span>
                  </div>
                  <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-100">
                    <div className={`h-full rounded-full ${item.barClass} animate-progress-fill progress-bar-animated`} style={{ width: `${item.percent}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Link to="/member/nutrition" className="mt-5 inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-brand-800 px-4 text-xs font-bold text-white no-underline transition hover:bg-brand-900">
            Mở công cụ tính calo
            <ArrowRightIcon className="size-4" />
          </Link>
        </section>
      </div>

      <section id="progress" className="mt-6 overflow-hidden rounded-3xl border border-slate-200/80 bg-white/90 p-5 shadow-sm backdrop-blur-sm animate-fade-in-up delay-700 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-blue-100 to-blue-200 text-blue-600 shadow-sm">
              <TrendUpIcon className="size-5" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-700">Tiến độ cơ thể</p>
              <h2 className="text-xl font-extrabold tracking-[-0.04em] sm:text-2xl">Chỉ số mới nhất</h2>
            </div>
          </div>
          <span className="flex items-center gap-1.5 text-xs text-slate-500">
            <ClockIcon className="size-3.5" />
            Cập nhật lần cuối: 10/06/2026
          </span>
        </div>
        <Link to="/member/body-progress" className="mt-4 inline-flex h-10 items-center justify-center rounded-xl border border-brand-100 bg-brand-50 px-4 text-xs font-bold text-brand-700 no-underline transition hover:border-brand-200 hover:bg-brand-100 sm:w-fit">
          Xem chi tiết tiến độ
        </Link>

        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {progress.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.label} className="card-hover-lift group relative overflow-hidden rounded-2xl border border-slate-100/80 bg-gradient-to-br from-slate-50 to-white p-5">
                <div className="absolute -right-4 -top-4 size-16 rounded-full bg-brand-100/30 blur-xl transition-opacity duration-500 group-hover:opacity-80" />
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-400">{item.label}</p>
                    <span className="grid size-8 place-items-center rounded-lg bg-brand-50 text-brand-600">
                      <Icon className="size-4" />
                    </span>
                  </div>
                  <p className="mt-3 text-2xl font-extrabold tracking-[-0.04em]">{item.value}</p>
                  <div className="mt-2 flex items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-bold text-emerald-700">↓ {item.change}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="mt-6 overflow-hidden rounded-3xl border border-slate-200/80 bg-white/90 p-5 shadow-sm backdrop-blur-sm animate-fade-in-up delay-800 sm:p-6">
        <div className="mb-5 flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-purple-100 to-purple-200 text-purple-600 shadow-sm">
            <ClockIcon className="size-5" />
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-700">Hoạt động gần đây</p>
            <h2 className="text-xl font-extrabold tracking-[-0.04em] sm:text-2xl">Lịch sử</h2>
          </div>
        </div>

        <div>
          {recentActivities.map((activity, index) => {
            const Icon = activity.icon;
            return (
              <div key={activity.action} className="schedule-row relative flex gap-4 py-3 pl-3">
                {index !== recentActivities.length - 1 && <div className="absolute left-[27px] top-[44px] h-[calc(100%-20px)] w-[2px] bg-slate-100" />}
                <span className="relative z-10 grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-slate-50 to-slate-100 text-slate-600 shadow-sm">
                  <Icon className="size-4" />
                </span>
                <div className="flex-1">
                  <p className="text-sm font-bold text-slate-900">{activity.action}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{activity.detail}</p>
                </div>
                <span className="shrink-0 self-center text-[11px] font-semibold text-slate-400">{activity.time}</span>
              </div>
            );
          })}
        </div>
      </section>
    </MemberLayout>
  );
}
