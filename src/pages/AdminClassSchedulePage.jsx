import { useState } from "react";
import { Link, useParams } from "react-router";
import { Icon, Sidebar, Topbar } from "./AdminPage";

const days = [
  { label: "Thứ 2", date: "14" },
  { label: "Thứ 3", date: "15", active: true },
  { label: "Thứ 4", date: "16" },
  { label: "Thứ 5", date: "17" },
  { label: "Thứ 6", date: "18" },
  { label: "Thứ 7", date: "19", weekend: true },
  { label: "Chủ nhật", date: "20", weekend: true },
];

const times = ["08:00", "09:00", "10:00", "11:00"];

const trainerProfiles = [
  { id: "PT-2024-001", name: "Nguyễn Văn Nam", specialties: "Gym · Bodybuilding", members: 12, classes: 8 },
  { id: "PT-2024-005", name: "Lê Thị Thanh", specialties: "Yoga · Pilates", members: 15, classes: 12 },
  { id: "PT-2024-009", name: "Trần Hoàng Long", specialties: "Boxing · Kickboxing", members: 8, classes: 5 },
  { id: "PT-2024-012", name: "Phạm Minh Anh", specialties: "Zumba · Aerobic", members: 20, classes: 15 },
];

const classEvents = [
  { trainerId: "PT-2024-005", day: 0, time: "08:00", name: "Yoga Flow", trainer: "Lê Thị Thanh", room: "P.01", capacity: "15/20", tone: "brand" },
  { trainerId: "PT-2024-012", day: 2, time: "08:00", name: "Zumba Gold", trainer: "Phạm Minh Anh", room: "P.03", capacity: "08/25", tone: "sky" },
  { trainerId: "PT-2024-001", day: 1, time: "09:00", name: "Body Pump", trainer: "Nguyễn Văn Nam", room: "P.GYM", capacity: "20/20", tone: "amber" },
  { trainerId: "PT-2024-005", day: 3, time: "10:00", name: "Pilates Advanced", trainer: "Lê Thị Thanh", room: "P.02", capacity: "12/15", tone: "brand" },
  { trainerId: "PT-2024-009", day: 5, time: "08:00", name: "Boxing Foundation", trainer: "Trần Hoàng Long", room: "BOX", capacity: "10/16", tone: "rose" },
  { trainerId: "PT-2024-001", day: 4, time: "10:00", name: "Strength Builder", trainer: "Nguyễn Văn Nam", room: "P.GYM", capacity: "14/18", tone: "brand" },
  { trainerId: "PT-2024-012", day: 4, time: "11:00", name: "Aerobic Dance", trainer: "Phạm Minh Anh", room: "P.03", capacity: "18/25", tone: "sky" },
];

const tones = {
  brand: "border-brand-700 bg-brand-50 text-brand-800",
  sky: "border-sky-600 bg-sky-50 text-sky-800",
  amber: "border-amber-600 bg-amber-50 text-amber-800",
  rose: "border-rose-600 bg-rose-50 text-rose-800",
};

function ViewToggle() {
  return (
    <div className="flex rounded-xl bg-slate-100 p-1">
      {["Ngày", "Tuần", "Tháng"].map((item) => (
        <button
          type="button"
          key={item}
          className={`rounded-lg px-4 py-2 text-xs font-bold transition ${item === "Tuần" ? "bg-white text-brand-700 shadow-sm" : "text-slate-500 hover:text-slate-800"}`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}

function TrainerSummary({ trainer }) {
  if (!trainer) return null;

  return (
    <section className="mb-5 grid gap-4 rounded-2xl border border-brand-100 bg-brand-50 p-4 md:grid-cols-[1fr_auto] md:items-center">
      <div className="flex items-center gap-4">
        <span className="grid size-12 place-items-center rounded-2xl bg-white text-brand-700 shadow-sm">
          <Icon name="trainer" className="size-6" />
        </span>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-brand-700">Đang phân lịch cho PT</p>
          <h2 className="mt-1 text-lg font-bold text-slate-900">{trainer.name}</h2>
          <p className="mt-1 text-xs text-slate-500">{trainer.id} · {trainer.specialties}</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 text-center">
        <div className="rounded-xl bg-white px-4 py-3">
          <p className="text-[10px] font-semibold text-slate-400">Hội viên</p>
          <p className="text-lg font-bold text-brand-700">{trainer.members}</p>
        </div>
        <div className="rounded-xl bg-white px-4 py-3">
          <p className="text-[10px] font-semibold text-slate-400">Số lớp</p>
          <p className="text-lg font-bold text-brand-700">{trainer.classes}</p>
        </div>
      </div>
    </section>
  );
}

function ClassCard({ item }) {
  return (
    <button
      type="button"
      className={`absolute inset-1 rounded-xl border-l-4 p-2 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${tones[item.tone]}`}
    >
      <h3 className="truncate text-[13px] font-bold">{item.name}</h3>
      <p className="mt-1 flex items-center gap-1 truncate text-[11px] text-slate-500">
        <Icon name="trainer" className="size-3.5" />
        {item.trainer}
      </p>
      <div className="mt-3 flex items-center justify-between gap-2 text-[10px]">
        <span className="rounded-md bg-white/70 px-1.5 py-0.5 font-semibold text-slate-600">{item.room}</span>
        <span className="font-extrabold">{item.capacity}</span>
      </div>
    </button>
  );
}

function CalendarGrid({ events, onCreate }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_1px_3px_rgb(15_23_42/3%)]">
      <div className="overflow-x-auto">
        <div className="min-w-[1120px]">
          <div className="grid grid-cols-[76px_repeat(7,minmax(145px,1fr))] border-b border-slate-200 bg-slate-50">
            <div className="p-4" />
            {days.map((day) => (
              <div key={day.label} className={`border-l border-slate-200 p-4 text-center ${day.active ? "bg-brand-50" : ""}`}>
                <p className={`text-[10px] font-bold uppercase tracking-[0.12em] ${day.active ? "text-brand-700" : day.weekend ? "text-red-500" : "text-slate-400"}`}>{day.label}</p>
                <p className={`mt-1 text-xl font-bold ${day.active ? "text-brand-700" : day.weekend ? "text-red-500" : "text-slate-800"}`}>{day.date}</p>
              </div>
            ))}
          </div>

          <div className="relative">
            <div className="absolute left-0 right-0 top-[224px] z-10 border-t-2 border-brand-700">
              <span className="absolute -top-3 left-0 rounded-r-md bg-brand-700 px-1.5 py-0.5 text-[10px] font-bold text-white">10:00</span>
            </div>

            {times.map((time) => (
              <div key={time} className="grid min-h-28 grid-cols-[76px_repeat(7,minmax(145px,1fr))] border-b border-slate-100 last:border-b-0">
                <div className="p-3 text-right text-[11px] font-bold text-slate-400">{time}</div>
                {days.map((day, dayIndex) => {
                  const event = events.find((item) => item.time === time && item.day === dayIndex);
                  return (
                    <div
                      key={`${time}-${day.label}`}
                      onClick={!event ? onCreate : undefined}
                      className={`relative border-l border-slate-100 ${event ? "" : "cursor-pointer transition hover:bg-brand-50/45"}`}
                    >
                      {event && <ClassCard item={event} />}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CreateClassDrawer({ open, onClose, selectedTrainer }) {
  if (!open) return null;

  const trainerName = selectedTrainer?.name || "Lê Thị Thanh";

  return (
    <div className="fixed inset-0 z-50">
      <button type="button" aria-label="Đóng form tạo lớp" onClick={onClose} className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm" />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-[500px] flex-col bg-white shadow-2xl">
        <header className="flex items-center justify-between border-b border-slate-200 p-5">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-brand-700">Lịch lớp học</p>
            <h2 className="mt-1 text-xl font-bold text-slate-900">Tạo lớp học mới</h2>
          </div>
          <button type="button" onClick={onClose} className="grid size-10 place-items-center rounded-xl text-slate-500 hover:bg-slate-100" aria-label="Đóng">
            <Icon name="close" />
          </button>
        </header>

        <form className="admin-scrollbar flex-1 space-y-5 overflow-y-auto p-5">
          <div className="flex gap-3 rounded-2xl border border-red-100 bg-red-50 p-4 text-red-700">
            <Icon name="warning" className="mt-0.5 size-5 shrink-0" />
            <div>
              <p className="text-sm font-bold">Cảnh báo xung đột lịch</p>
              <p className="mt-1 text-xs leading-5">Nếu PT đã có lịch dạy cùng khung giờ, hệ thống sẽ cảnh báo để admin đổi ca hoặc đổi phòng.</p>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold text-slate-500">Chọn lớp học</label>
            <select defaultValue="Yoga Flow" className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-brand-600 focus:ring-3 focus:ring-brand-600/10">
              <option>Yoga Flow</option>
              <option>Zumba Gold</option>
              <option>Body Pump</option>
              <option>Pilates</option>
              <option>Boxing Foundation</option>
              <option>Strength Builder</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold text-slate-500">Huấn luyện viên</label>
            <select defaultValue={trainerName} className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-brand-600 focus:ring-3 focus:ring-brand-600/10">
              {trainerProfiles.map((trainer) => (
                <option key={trainer.id}>{trainer.name}</option>
              ))}
            </select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-500">Ngày dạy</label>
              <input type="date" defaultValue="2024-10-15" className="h-11 w-full rounded-xl border border-slate-200 px-3 text-sm outline-none focus:border-brand-600 focus:ring-3 focus:ring-brand-600/10" />
            </div>
            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-500">Phòng học</label>
              <select defaultValue="Phòng Yoga 01" className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-brand-600 focus:ring-3 focus:ring-brand-600/10">
                <option>Phòng Yoga 01</option>
                <option>Phòng Studio 02</option>
                <option>Khu tập Gym</option>
                <option>Khu Boxing</option>
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-500">Giờ bắt đầu</label>
              <input type="time" defaultValue="08:00" className="h-11 w-full rounded-xl border border-slate-200 px-3 text-sm outline-none focus:border-brand-600 focus:ring-3 focus:ring-brand-600/10" />
            </div>
            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-500">Giờ kết thúc</label>
              <input type="time" defaultValue="09:30" className="h-11 w-full rounded-xl border border-slate-200 px-3 text-sm outline-none focus:border-brand-600 focus:ring-3 focus:ring-brand-600/10" />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold text-slate-500">Sức chứa tối đa</label>
            <div className="flex items-center gap-4 rounded-xl border border-slate-200 px-4 py-3">
              <input type="range" min="5" max="50" defaultValue="20" className="flex-1 accent-brand-700" />
              <span className="w-10 text-center text-sm font-bold text-slate-800">20</span>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <h3 className="mb-3 text-sm font-bold text-slate-900">Tóm tắt lớp học</h3>
            <ul className="space-y-2 text-xs text-slate-500">
              <li className="flex justify-between"><span>Thời lượng:</span><strong className="text-slate-800">90 phút</strong></li>
              <li className="flex justify-between"><span>Địa điểm:</span><strong className="text-slate-800">Cơ sở Quận 1</strong></li>
              <li className="flex justify-between"><span>PT phụ trách:</span><strong className="text-slate-800">{trainerName}</strong></li>
            </ul>
          </div>
        </form>

        <footer className="flex gap-3 border-t border-slate-200 bg-white p-5">
          <button type="button" onClick={onClose} className="h-11 flex-1 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50">Hủy bỏ</button>
          <button type="button" className="h-11 flex-1 rounded-xl bg-brand-800 text-xs font-bold text-white hover:bg-brand-900">Lưu thông tin</button>
        </footer>
      </aside>
    </div>
  );
}

export default function AdminClassSchedulePage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { trainerId } = useParams();
  const decodedTrainerId = trainerId ? decodeURIComponent(trainerId) : "";
  const selectedTrainer = trainerProfiles.find((trainer) => trainer.id === decodedTrainerId);
  const visibleEvents = selectedTrainer ? classEvents.filter((event) => event.trainerId === selectedTrainer.id) : classEvents;

  return (
    <div className="min-h-screen bg-[#f6f8f6] text-slate-900">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} activeSection={selectedTrainer ? "trainers" : "classes"} />
      <div className="flex min-h-screen flex-col lg:ml-[272px]">
        <Topbar onMenuOpen={() => setSidebarOpen(true)} />

        <main className="flex-1 p-4 sm:p-6 xl:p-8">
          <div className="mx-auto max-w-[1500px]">
            <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-brand-700">Quản lý luyện tập</p>
                <h1 className="mt-1 text-2xl font-bold tracking-[-0.04em] text-slate-900 sm:text-3xl">
                  {selectedTrainer ? `Lịch lớp của ${selectedTrainer.name}` : "Quản lý lịch lớp"}
                </h1>
                <p className="mt-2 flex items-center gap-2 text-xs text-slate-500 sm:text-sm">
                  <Icon name="calendar" className="size-4" />
                  Tuần 42: 14/10 - 20/10/2024
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                {selectedTrainer && (
                  <Link to="/admin/trainers" className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-xs font-bold text-slate-600 no-underline transition hover:border-slate-300">
                    <Icon name="chevronLeft" className="size-4" />
                    Quay lại danh sách PT
                  </Link>
                )}
                <ViewToggle />
                <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex h-11 items-center gap-2 rounded-xl bg-brand-800 px-5 text-xs font-bold text-white shadow-[0_6px_18px_rgb(7_81_41/18%)] transition hover:bg-brand-900">
                  <Icon name="plus" className="size-4" />
                  Tạo lớp mới
                </button>
              </div>
            </div>

            <TrainerSummary trainer={selectedTrainer} />
            <CalendarGrid events={visibleEvents} onCreate={() => setDrawerOpen(true)} />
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

      <CreateClassDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} selectedTrainer={selectedTrainer} />
    </div>
  );
}
