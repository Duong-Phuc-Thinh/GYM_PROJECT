import { useState } from "react";
import { Icon, Sidebar, Topbar } from "./AdminPage";

const plans = [
  { name: "Tăng Cơ 12 Tuần", member: "Nguyễn Minh Anh", active: true },
  { name: "Giảm mỡ nhanh", member: "Lê Hoàng Nam" },
  { name: "Yoga hồi phục", member: "Phạm Thảo Vi" },
  { name: "Sức bền toàn thân", member: "Trần Quốc Bảo" },
];

const weekDays = ["Thứ 2", "Thứ 3", "Thứ 4", "Thứ 5", "Thứ 6", "Thứ 7", "Chủ nhật"];

const exercises = [
  {
    name: "Barbell Bench Press",
    group: "Ngực",
    sets: "4",
    reps: "10-12",
    rest: "90s",
    weight: "60kg",
    note: "Giữ thanh đòn kiểm soát ở pha âm.",
    done: false,
  },
  {
    name: "Incline Dumbbell Flyes",
    group: "Ngực trên",
    sets: "3",
    reps: "12-15",
    rest: "60s",
    weight: "12kg",
    note: "Căng tối đa phần ngực.",
    done: true,
  },
  {
    name: "Overhead Press",
    group: "Vai",
    sets: "4",
    reps: "8-10",
    rest: "120s",
    weight: "40kg",
    note: "Gồng core chặt, không võng lưng.",
    done: false,
  },
];

function PlansRail() {
  return (
    <aside className="admin-scrollbar h-full overflow-y-auto border-r border-slate-200 bg-slate-50">
      <div className="sticky top-0 z-10 bg-slate-50 p-4">
        <div className="mb-4 flex items-center justify-between px-2">
          <h2 className="text-sm font-bold text-slate-600">Danh sách giáo án</h2>
          <button type="button" className="grid size-8 place-items-center rounded-lg text-brand-700 hover:bg-brand-50" aria-label="Tạo giáo án mới">
            <Icon name="plus" className="size-4" />
          </button>
        </div>
        <div className="space-y-2">
          {plans.map((plan) => (
            <button
              type="button"
              key={plan.name}
              className={`w-full rounded-r-xl border-l-4 p-3 text-left transition ${plan.active ? "border-brand-700 bg-white shadow-sm" : "border-transparent hover:bg-white"}`}
            >
              <div className="flex items-start justify-between gap-3">
                <span className={`text-sm font-bold ${plan.active ? "text-brand-700" : "text-slate-800"}`}>{plan.name}</span>
                <Icon name="dots" className="size-4 text-slate-300" />
              </div>
              <p className="mt-1 text-[11px] text-slate-400">Hội viên: {plan.member}</p>
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}

function PlanHeaderCard() {
  return (
    <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_1px_3px_rgb(15_23_42/3%)] sm:p-6">
      <div className="mb-6 flex flex-col justify-between gap-4 xl:flex-row xl:items-start">
        <div>
          <div className="mb-3 flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-bold tracking-[-0.04em] text-brand-800 sm:text-3xl">Lộ trình Tăng Cơ 12 Tuần</h1>
            <span className="rounded-full bg-brand-50 px-3 py-1.5 text-[11px] font-bold text-brand-700">Đang thực hiện</span>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-xs text-slate-500">
            <span className="inline-flex items-center gap-2"><Icon name="users" className="size-4" /><strong className="text-slate-800">Nguyễn Minh Anh</strong></span>
            <span className="inline-flex items-center gap-2"><Icon name="trainer" className="size-4" />PT: Trần Minh Quân</span>
            <span className="inline-flex items-center gap-2"><Icon name="trend" className="size-4" />Mục tiêu: Tăng 3kg cơ</span>
            <span className="inline-flex items-center gap-2"><Icon name="calendar" className="size-4" />15/10/2023 - 08/01/2024</span>
          </div>
        </div>

        <div className="flex gap-2">
          <IconButton icon="edit" label="Sửa giáo án" />
          <IconButton icon="fileText" label="Nhân bản giáo án" />
          <IconButton icon="trash" label="Xóa giáo án" danger />
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex flex-col justify-between gap-1 text-xs sm:flex-row sm:items-end">
          <span className="font-bold text-brand-700">Tiến độ hoàn thành: 45% (Tuần 5/12)</span>
          <span className="text-slate-400">32/72 bài tập đã hoàn thành</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-slate-100">
          <div className="h-full w-[45%] rounded-full bg-brand-700" />
        </div>
      </div>
    </section>
  );
}

function IconButton({ icon, label, danger = false }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={`grid size-10 place-items-center rounded-xl border border-slate-200 transition hover:bg-slate-50 ${danger ? "text-red-500 hover:border-red-200 hover:bg-red-50" : "text-slate-500 hover:text-brand-700"}`}
    >
      <Icon name={icon} className="size-4.5" />
    </button>
  );
}

function WeekTabs() {
  return (
    <nav className="admin-scrollbar mb-6 flex gap-5 overflow-x-auto border-b border-slate-200" aria-label="Ngày tập trong tuần">
      {weekDays.map((day, index) => (
        <button
          type="button"
          key={day}
          className={`relative shrink-0 border-b-2 px-2 pb-4 text-sm font-bold transition ${index === 0 ? "border-brand-700 text-brand-700" : "border-transparent text-slate-400 hover:text-brand-700"}`}
        >
          {day}
          {index === 3 && <span className="absolute bottom-1 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-brand-700" />}
        </button>
      ))}
    </nav>
  );
}

function ExerciseCard({ exercise }) {
  const stats = [
    ["Sets", exercise.sets],
    ["Reps", exercise.reps],
    ["Nghỉ", exercise.rest],
    ["Tạ", exercise.weight],
  ];

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_1px_3px_rgb(15_23_42/3%)] transition hover:shadow-md">
      <div className="grid gap-4 xl:grid-cols-[24px_1.35fr_2fr_1.1fr_1.15fr] xl:items-center">
        <span className="hidden cursor-grab text-slate-300 xl:block">
          <Icon name="menu" className="size-5 rotate-90" />
        </span>

        <div>
          <h3 className="text-sm font-bold text-slate-900">{exercise.name}</h3>
          <span className="mt-2 inline-flex rounded-lg bg-sky-50 px-2.5 py-1 text-[10px] font-bold text-sky-700">{exercise.group}</span>
        </div>

        <div className="grid grid-cols-4 gap-2 text-center">
          {stats.map(([label, value]) => (
            <div key={label} className="rounded-xl bg-slate-50 px-2 py-2">
              <p className="text-[9px] font-bold uppercase tracking-[0.1em] text-slate-400">{label}</p>
              <p className="mt-1 text-sm font-bold text-slate-800">{value}</p>
            </div>
          ))}
        </div>

        <p className="text-xs italic leading-5 text-slate-500">{exercise.note}</p>

        <div className="flex justify-end gap-2">
          <button
            type="button"
            className={`inline-flex h-9 items-center gap-1.5 rounded-xl px-3 text-[11px] font-bold transition ${exercise.done ? "bg-brand-700 text-white opacity-80" : "border border-brand-700 bg-brand-50 text-brand-700 hover:bg-brand-700 hover:text-white"}`}
          >
            <Icon name="success" className="size-4" />
            {exercise.done ? "Đã xong" : "Hoàn thành"}
          </button>
          <button type="button" className="grid size-9 place-items-center rounded-xl text-slate-400 hover:bg-slate-100 hover:text-brand-700" aria-label="Sửa bài tập">
            <Icon name="edit" className="size-4" />
          </button>
        </div>
      </div>
    </article>
  );
}

function ExercisesSection() {
  return (
    <section>
      <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <h2 className="text-lg font-bold text-slate-900">Lịch tập Thứ 2: Nhóm cơ Ngực & Vai</h2>
        <button type="button" className="inline-flex h-10 w-fit items-center gap-2 rounded-xl border border-brand-200 bg-brand-50 px-4 text-xs font-bold text-brand-700 transition hover:bg-brand-100">
          <Icon name="plus" className="size-4" />
          Thêm bài tập
        </button>
      </div>

      <div className="space-y-4">
        {exercises.map((exercise) => <ExerciseCard key={exercise.name} exercise={exercise} />)}
        <button type="button" className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-200 py-4 text-sm font-bold text-slate-400 transition hover:border-brand-500 hover:text-brand-700">
          <Icon name="plus" className="size-4" />
          Thêm bài tập cho Thứ 2
        </button>
      </div>
    </section>
  );
}

export default function AdminWorkoutPlansPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f6f8f6] text-slate-900">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} activeSection="workoutPlans" />
      <div className="flex min-h-screen flex-col lg:ml-[272px]">
        <Topbar onMenuOpen={() => setSidebarOpen(true)} />

        <main className="flex-1 lg:grid lg:grid-cols-[320px_1fr]">
          <div className="hidden lg:block">
            <PlansRail />
          </div>

          <div className="p-4 sm:p-6 xl:p-8">
            <div className="mx-auto max-w-[1280px]">
              <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-brand-700">Quản lý luyện tập</p>
                  <h1 className="mt-1 text-2xl font-bold tracking-[-0.04em] text-slate-900 sm:text-3xl">Quản lý giáo án tập luyện</h1>
                  <p className="mt-2 text-xs text-slate-500 sm:text-sm">Theo dõi lộ trình, ngày tập và danh sách bài tập của từng hội viên.</p>
                </div>
                <button type="button" className="inline-flex h-10 w-fit items-center gap-2 rounded-xl bg-brand-800 px-4 text-xs font-bold text-white shadow-[0_6px_18px_rgb(7_81_41/18%)] transition hover:bg-brand-900">
                  <Icon name="plus" className="size-4" />
                  Tạo giáo án mới
                </button>
              </div>

              <PlanHeaderCard />
              <WeekTabs />
              <ExercisesSection />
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
