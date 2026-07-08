import { useState } from "react";
import { Link, useParams } from "react-router";
import { Icon, Sidebar, Topbar } from "./AdminPage";

const member = {
  name: "Nguyễn Minh Anh",
  code: "HV000128",
  status: "Đang hoạt động",
  joinedAt: "15/10/2023",
  birthday: "15/08/1995",
  phone: "090 123 4567",
  email: "anh.nguyen@email.com",
  address: "Quận 1, TP.HCM",
  avatar:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAFSy2ayvfEGbLj73OqBmbytl5JMeRq8_Jpjwj2RhUM6niNVaO8-LR2YoozhBxl8vi_720Q0smz6tkvfAYXKV5bpa0TL37gBBIXhmjW3QEvoreVw44ahi1yHtVX172zlFHpPxbsLjBcxtcLtOvmVMqLk6PswXvYF8RHoxrC_zkW5Yiib0QULOQ6XHRAaIPkOA7oMO6uhtypDMuTyeLCZIPKa54rpikOPMW952tfdbYPmk1y4s5TK-Hq4w",
};

const healthMetrics = [
  { label: "Cân nặng", value: "68.5", unit: "kg" },
  { label: "BMI", value: "22.4" },
  { label: "Body Fat", value: "18", unit: "%" },
];

const personalInfo = [
  { label: "Họ tên", value: member.name },
  { label: "Ngày sinh", value: member.birthday },
  { label: "Số điện thoại", value: member.phone },
  { label: "Email", value: member.email },
  { label: "Địa chỉ", value: member.address },
];

const tabs = ["Tổng quan", "Gói tập", "Check-in", "Thanh toán", "Tiến độ cơ thể", "Dinh dưỡng", "Giáo án", "Ghi chú"];

const checkins = [
  { date: "15/05/2024", in: "08:30", out: "10:15", branch: "Quận 1 - CN1" },
  { date: "13/05/2024", in: "17:45", out: "19:30", branch: "Quận 1 - CN1" },
  { date: "11/05/2024", in: "08:15", out: "09:45", branch: "Quận 3 - CN2" },
];

const weightTrend = [90, 85, 82, 78, 75, 70];

function SectionCard({ title, icon, children, className = "" }) {
  return (
    <section className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_1px_3px_rgb(15_23_42/3%)] sm:p-6 ${className}`}>
      <h2 className="mb-5 flex items-center gap-2 text-base font-bold text-slate-900">
        <span className="grid size-9 place-items-center rounded-xl bg-brand-50 text-brand-700">
          <Icon name={icon} className="size-[18px]" />
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}

function ProfileHeader({ routeMemberId }) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_1px_3px_rgb(15_23_42/3%)] sm:p-6">
      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="relative w-fit shrink-0">
            <img src={member.avatar} alt={`Ảnh hội viên ${member.name}`} className="size-24 rounded-3xl object-cover ring-4 ring-brand-100 sm:size-28" />
            <span className="absolute -bottom-2 -right-2 grid size-9 place-items-center rounded-xl bg-brand-800 text-white shadow-lg shadow-brand-800/20">
              <Icon name="success" className="size-5" />
            </span>
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-bold tracking-[-0.04em] text-slate-900 sm:text-3xl">{member.name}</h1>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-[11px] font-bold text-brand-700">
                <span className="size-1.5 rounded-full bg-current" />
                {member.status}
              </span>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
              <strong className="text-slate-700">Mã HV: {routeMemberId || member.code}</strong>
              <span className="hidden text-slate-300 sm:inline">•</span>
              <span>Tham gia từ {member.joinedAt}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button type="button" className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-xs font-bold text-slate-600 transition hover:border-slate-300 hover:bg-slate-50">
            <Icon name="edit" className="size-4" />
            Chỉnh sửa
          </button>
          <Link to="/admin/members/package-registration" className="inline-flex h-10 items-center gap-2 rounded-xl bg-brand-800 px-4 text-xs font-bold text-white no-underline shadow-[0_6px_18px_rgb(7_81_41/18%)] transition hover:bg-brand-900">
            <Icon name="renew" className="size-4" />
            Gia hạn gói
          </Link>
        </div>
      </div>

      <nav className="admin-scrollbar mt-8 flex gap-6 overflow-x-auto border-b border-slate-200" aria-label="Tab hồ sơ hội viên">
        {tabs.map((tab, index) => {
          const className = `shrink-0 border-b-2 pb-4 text-xs font-bold transition ${index === 0 ? "border-brand-700 text-brand-700" : "border-transparent text-slate-400 hover:text-brand-700"}`;
          if (tab === "Tiến độ cơ thể") {
            return <Link key={tab} to={`/admin/members/${encodeURIComponent(routeMemberId || member.code)}/body-progress`} className={`${className} no-underline`}>{tab}</Link>;
          }
          if (tab === "Dinh dưỡng") {
            return <Link key={tab} to={`/admin/members/${encodeURIComponent(routeMemberId || member.code)}/nutrition-plan`} className={`${className} no-underline`}>{tab}</Link>;
          }
          return (
            <button type="button" key={tab} className={className}>
              {tab}
            </button>
          );
        })}
      </nav>
    </section>
  );
}

function PersonalInfoCard() {
  return (
    <SectionCard title="Thông tin cá nhân" icon="users">
      <dl className="space-y-4">
        {personalInfo.map((item) => (
          <div key={item.label}>
            <dt className="mb-1 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">{item.label}</dt>
            <dd className="text-sm font-semibold text-slate-800">{item.value}</dd>
          </div>
        ))}
      </dl>
    </SectionCard>
  );
}

function HealthCard() {
  return (
    <SectionCard title="Chỉ số sức khỏe" icon="report">
      <div className="grid grid-cols-3 gap-3">
        {healthMetrics.map((metric) => (
          <div key={metric.label} className="rounded-2xl border border-slate-200 bg-slate-50 p-3 text-center">
            <p className="text-[10px] font-semibold text-slate-400">{metric.label}</p>
            <p className="mt-1 text-lg font-bold tracking-[-0.03em] text-brand-700">
              {metric.value} {metric.unit && <span className="text-xs font-semibold">{metric.unit}</span>}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-7">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-500">Xu hướng cân nặng 6 tháng</p>
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-700">
            <Icon name="trend" className="size-3.5" />
            -2.4kg
          </span>
        </div>
        <div className="flex h-24 items-end gap-2 rounded-2xl bg-slate-50 px-3 pt-4">
          {weightTrend.map((height, index) => (
            <div key={index} className="flex flex-1 flex-col items-center justify-end gap-1">
              <div className={`w-full rounded-t-lg ${index === weightTrend.length - 1 ? "bg-brand-700" : "bg-brand-100"}`} style={{ height: `${height}%` }} />
              <span className="text-[9px] font-semibold text-slate-400">T{index + 1}</span>
            </div>
          ))}
        </div>
      </div>
    </SectionCard>
  );
}

function PackageCard() {
  return (
    <SectionCard title="Gói tập & Huấn luyện" icon="payment" className="relative overflow-hidden">
      <div className="pointer-events-none absolute right-6 top-6 text-brand-700/5">
        <Icon name="success" className="size-24" />
      </div>

      <div className="relative space-y-5">
        <div className="grid gap-4 rounded-2xl bg-brand-800 p-5 text-white sm:grid-cols-2">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-brand-100">Gói hiện tại</p>
            <p className="mt-1 text-lg font-bold">Gói Gold 12 tháng</p>
          </div>
          <div className="sm:text-right">
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-brand-100">Ngày hết hạn</p>
            <p className="mt-1 text-lg font-bold">15/10/2024</p>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700">
            <Icon name="workout" className="size-6" />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold text-slate-400">Huấn luyện viên cá nhân</p>
            <p className="mt-1 font-bold text-slate-800">Lê Hoàng Nam</p>
          </div>
          <button type="button" className="ml-auto grid size-10 shrink-0 place-items-center rounded-xl text-brand-700 hover:bg-brand-50" aria-label="Mở trao đổi với huấn luyện viên">
            <Icon name="help" className="size-5" />
          </button>
        </div>
      </div>
    </SectionCard>
  );
}

function ActivityCard() {
  const rows = [
    { icon: "login", label: "Lần check-in cuối", value: "Hôm nay, 08:30 sáng" },
    { icon: "renew", label: "Tần suất tập luyện", value: "4.2 buổi / tuần" },
  ];

  return (
    <SectionCard title="Lịch sử hoạt động" icon="renew">
      <div className="space-y-5">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-slate-100 text-brand-700">
              <Icon name={row.icon} className="size-5" />
            </span>
            <div>
              <p className="text-[11px] font-semibold text-slate-400">{row.label}</p>
              <p className="mt-1 text-sm font-bold text-slate-800">{row.value}</p>
            </div>
          </div>
        ))}

        <div className="border-t border-slate-100 pt-5">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">Thời gian tập cao điểm</p>
          <div className="flex flex-wrap gap-2">
            <span className="rounded-lg bg-slate-100 px-3 py-2 text-[11px] font-semibold text-slate-600">06:00 - 08:00</span>
            <span className="rounded-lg bg-slate-100 px-3 py-2 text-[11px] font-semibold text-slate-600">18:00 - 20:00</span>
          </div>
        </div>
      </div>
    </SectionCard>
  );
}

function RecentCheckinsTable() {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_1px_3px_rgb(15_23_42/3%)]">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
        <div>
          <h2 className="text-base font-bold text-slate-900">Check-in gần đây</h2>
          <p className="mt-1 text-[11px] text-slate-400">3 lượt check-in mới nhất của hội viên</p>
        </div>
        <button type="button" className="text-xs font-bold text-brand-700 hover:underline">Xem tất cả</button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left">
          <thead className="bg-slate-50 text-[10px] uppercase tracking-[0.08em] text-slate-400">
            <tr>
              <th className="px-6 py-3 font-semibold">Ngày</th>
              <th className="px-5 py-3 font-semibold">Giờ vào</th>
              <th className="px-5 py-3 font-semibold">Giờ ra</th>
              <th className="px-5 py-3 font-semibold">Cơ sở</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {checkins.map((item) => (
              <tr key={`${item.date}-${item.in}`} className="text-xs transition hover:bg-slate-50">
                <td className="px-6 py-4 font-semibold text-slate-700">{item.date}</td>
                <td className="px-5 py-4 text-slate-600">{item.in}</td>
                <td className="px-5 py-4 text-slate-600">{item.out}</td>
                <td className="px-5 py-4 text-slate-600">{item.branch}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function AdminMemberDetailPage() {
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
            <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <Link to="/admin/members" className="mt-1 grid size-10 shrink-0 place-items-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:border-slate-300 hover:bg-slate-50" aria-label="Quay lại danh sách hội viên">
                  <Icon name="chevronLeft" className="size-5" />
                </Link>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-brand-700">Quản lý hội viên</p>
                  <h1 className="mt-1 text-2xl font-bold tracking-[-0.04em] text-slate-900 sm:text-3xl">Chi tiết hồ sơ hội viên</h1>
                  <p className="mt-2 text-xs text-slate-500 sm:text-sm">Xem nhanh thông tin cá nhân, gói tập, check-in và chỉ số sức khỏe.</p>
                </div>
              </div>
            </div>

            <ProfileHeader routeMemberId={displayCode} />

            <section className="mt-6 grid grid-cols-12 gap-5 xl:gap-6">
              <div className="col-span-12 space-y-5 lg:col-span-4">
                <PersonalInfoCard />
                <HealthCard />
              </div>

              <div className="col-span-12 space-y-5 lg:col-span-8">
                <div className="grid gap-5 xl:grid-cols-2">
                  <PackageCard />
                  <ActivityCard />
                </div>
                <RecentCheckinsTable />
              </div>
            </section>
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
