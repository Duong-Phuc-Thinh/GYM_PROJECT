import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import { Icon, Sidebar, Topbar } from "./AdminPage";
import useDebouncedValue from "../hooks/useDebouncedValue";
import { getTrainers, updateTrainerStatus } from "../services/trainerService";

const statusOptions = [
  ["", "Tất cả trạng thái"],
  ["ACTIVE", "Đang hoạt động"],
  ["INACTIVE", "Ngưng hoạt động"],
  ["ON_LEAVE", "Nghỉ phép"],
];

const specializationOptions = [
  ["", "Tất cả chuyên môn"],
  ["Gym", "Gym"],
  ["Yoga", "Yoga"],
  ["Boxing", "Boxing"],
  ["Pilates", "Pilates"],
  ["Zumba", "Zumba"],
  ["Bodybuilding", "Bodybuilding"],
];

const statusMeta = {
  ACTIVE: { label: "Đang hoạt động", className: "bg-emerald-50 text-emerald-700" },
  INACTIVE: { label: "Ngưng hoạt động", className: "bg-slate-100 text-slate-600" },
  ON_LEAVE: { label: "Nghỉ phép", className: "bg-orange-50 text-orange-700" },
};

function getInitials(name = "PT") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(-2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function getTrainerName(trainer) {
  return trainer.user?.full_name || `User #${trainer.user_id}`;
}

function StatCard({ label, value, icon, className }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-4">
        <span className={`grid size-12 place-items-center rounded-2xl ${className}`}>
          <Icon name={icon} className="size-6" />
        </span>
        <div>
          <p className="text-[11px] font-semibold text-slate-400">{label}</p>
          <p className="mt-1 text-2xl font-bold tracking-[-0.04em] text-slate-900">{value}</p>
        </div>
      </div>
    </article>
  );
}

function Filters({ filters, setFilters }) {
  function updateField(event) {
    setFilters((current) => ({ ...current, page: 1, [event.target.name]: event.target.value }));
  }

  return (
    <section className="mb-5 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 xl:flex-row xl:items-center">
      <div className="relative min-w-0 flex-1">
        <Icon name="search" className="pointer-events-none absolute left-3.5 top-1/2 size-[17px] -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          name="search"
          value={filters.search}
          onChange={updateField}
          placeholder="Tìm kiếm mã PT, tên, email, số điện thoại..."
          className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-xs outline-none placeholder:text-slate-400 focus:border-brand-600 focus:bg-white focus:ring-3 focus:ring-brand-600/10"
        />
      </div>
      <div className="grid grid-cols-2 gap-3 sm:flex">
        <select name="status" value={filters.status} onChange={updateField} className="h-10 min-w-0 rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-600 outline-none sm:min-w-44">
          {statusOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
        <select name="specialization" value={filters.specialization} onChange={updateField} className="h-10 min-w-0 rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-600 outline-none sm:min-w-44">
          {specializationOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
        <button
          type="button"
          onClick={() => setFilters({ search: "", status: "", specialization: "", page: 1, limit: 10 })}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-xs font-bold text-slate-600 transition hover:border-slate-300"
        >
          <Icon name="filter" className="size-4" />
          Xóa lọc
        </button>
      </div>
    </section>
  );
}

function LoadingRows() {
  return (
    <tbody className="divide-y divide-slate-100">
      {[1, 2, 3, 4].map((item) => (
        <tr key={item}>
          <td colSpan={7} className="px-6 py-4">
            <div className="h-12 animate-pulse rounded-xl bg-slate-100" />
          </td>
        </tr>
      ))}
    </tbody>
  );
}

function TrainersTable({ rows, loading, onStatusChange }) {
  if (!loading && rows.length === 0) {
    return (
      <section className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
        <Icon name="trainer" className="mx-auto size-10 text-slate-300" />
        <h2 className="mt-4 text-base font-bold text-slate-900">Chưa có PT phù hợp</h2>
        <p className="mt-2 text-sm text-slate-500">Thử thay đổi từ khóa tìm kiếm hoặc bộ lọc trạng thái/chuyên môn.</p>
      </section>
    );
  }

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1080px] text-left">
          <thead className="bg-slate-50 text-[10px] uppercase tracking-[0.08em] text-slate-400">
            <tr>
              <th className="px-6 py-3.5 font-semibold">PT</th>
              <th className="px-5 py-3.5 font-semibold">Chuyên môn</th>
              <th className="px-5 py-3.5 text-center font-semibold">Kinh nghiệm</th>
              <th className="px-5 py-3.5 font-semibold">Liên hệ</th>
              <th className="px-5 py-3.5 font-semibold">Ngày vào làm</th>
              <th className="px-5 py-3.5 font-semibold">Trạng thái</th>
              <th className="px-6 py-3.5 text-right font-semibold">Thao tác</th>
            </tr>
          </thead>

          {loading ? (
            <LoadingRows />
          ) : (
            <tbody className="divide-y divide-slate-100">
              {rows.map((trainer) => {
                const name = getTrainerName(trainer);
                const status = statusMeta[trainer.status] || statusMeta.INACTIVE;

                return (
                  <tr key={trainer.id} className="text-xs transition hover:bg-slate-50/80">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {trainer.user?.avatar_url ? (
                          <img src={trainer.user.avatar_url} alt={name} className="size-11 rounded-full object-cover" />
                        ) : (
                          <span className="grid size-11 place-items-center rounded-full bg-brand-50 text-[11px] font-extrabold text-brand-700">
                            {getInitials(name)}
                          </span>
                        )}
                        <div>
                          <strong className="block text-[13px] text-slate-800">{name}</strong>
                          <span className="mt-1 block text-[10px] text-slate-400">Mã PT: {trainer.trainer_code}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-[10px] font-semibold text-slate-500">{trainer.specialization}</span>
                    </td>
                    <td className="px-5 py-4 text-center font-semibold text-slate-700">{trainer.experience_years} năm</td>
                    <td className="px-5 py-4 text-slate-500">
                      <p>{trainer.user?.email || "Chưa có email"}</p>
                      <p className="mt-1">{trainer.user?.phone || "Chưa có SĐT"}</p>
                    </td>
                    <td className="px-5 py-4 font-semibold text-slate-600">{trainer.hire_date || "Chưa cập nhật"}</td>
                    <td className="px-5 py-4">
                      <select
                        value={trainer.status}
                        onChange={(event) => onStatusChange(trainer.id, event.target.value)}
                        className={`h-9 rounded-xl border border-transparent px-2.5 text-[10px] font-bold outline-none ${status.className}`}
                      >
                        <option value="ACTIVE">Đang hoạt động</option>
                        <option value="INACTIVE">Ngưng hoạt động</option>
                        <option value="ON_LEAVE">Nghỉ phép</option>
                      </select>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex justify-end gap-3">
                        <Link to={`/admin/trainers/${trainer.id}`} className="inline-flex items-center gap-1.5 text-[11px] font-bold text-brand-700 no-underline hover:underline">
                          <Icon name="view" className="size-4" />
                          Chi tiết
                        </Link>
                        <Link to={`/admin/trainers/${trainer.id}/edit`} className="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-500 no-underline hover:text-brand-700 hover:underline">
                          <Icon name="edit" className="size-4" />
                          Sửa
                        </Link>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          )}
        </table>
      </div>
    </section>
  );
}

function Pagination({ pagination, setFilters }) {
  if (!pagination?.total_pages || pagination.total_pages <= 1) return null;

  function goToPage(page) {
    setFilters((current) => ({ ...current, page }));
  }

  return (
    <div className="mt-4 flex flex-col items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 sm:flex-row sm:px-6">
      <p className="text-[10px] text-slate-400">
        Trang <strong className="text-slate-600">{pagination.page}</strong> / <strong className="text-slate-600">{pagination.total_pages}</strong>, tổng <strong className="text-slate-600">{pagination.total}</strong> PT
      </p>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          disabled={pagination.page <= 1}
          onClick={() => goToPage(pagination.page - 1)}
          className="grid size-9 place-items-center rounded-lg border border-slate-200 text-slate-500 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Icon name="chevronLeft" className="size-4" />
        </button>
        <button type="button" className="grid size-9 place-items-center rounded-lg bg-brand-800 text-[11px] font-bold text-white">
          {pagination.page}
        </button>
        <button
          type="button"
          disabled={pagination.page >= pagination.total_pages}
          onClick={() => goToPage(pagination.page + 1)}
          className="grid size-9 place-items-center rounded-lg border border-slate-200 text-slate-500 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Icon name="chevronRight" className="size-4" />
        </button>
      </div>
    </div>
  );
}

export default function AdminTrainersPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [filters, setFilters] = useState({ search: "", status: "", specialization: "", page: 1, limit: 10 });
  const [trainers, setTrainers] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const debouncedSearch = useDebouncedValue(filters.search);

  const stats = useMemo(() => {
    const active = trainers.filter((trainer) => trainer.status === "ACTIVE").length;
    const onLeave = trainers.filter((trainer) => trainer.status === "ON_LEAVE").length;
    return [
      { label: "Tổng PT", value: pagination?.total ?? trainers.length, icon: "trainer", className: "bg-brand-50 text-brand-700" },
      { label: "Đang hoạt động", value: active, icon: "success", className: "bg-emerald-50 text-emerald-700" },
      { label: "Nghỉ phép", value: onLeave, icon: "calendar", className: "bg-orange-50 text-orange-700" },
      { label: "Trang hiện tại", value: trainers.length, icon: "users", className: "bg-sky-50 text-sky-700" },
    ];
  }, [pagination?.total, trainers]);

  async function loadTrainers() {
    setLoading(true);
    setError("");

    try {
      const response = await getTrainers({
        ...filters,
        search: debouncedSearch,
      });
      setTrainers(response.data.items || []);
      setPagination(response.data.pagination);
    } catch (err) {
      setError(err.message || "Không tải được danh sách PT.");
      setTrainers([]);
      setPagination(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTrainers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch, filters.status, filters.specialization, filters.page, filters.limit]);

  async function handleStatusChange(id, status) {
    setError("");
    try {
      await updateTrainerStatus(id, status);
      await loadTrainers();
    } catch (err) {
      setError(err.message || "Không cập nhật được trạng thái PT.");
    }
  }

  return (
    <div className="min-h-screen bg-[#f6f8f6] text-slate-900">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} activeSection="trainers" />
      <div className="flex min-h-screen flex-col lg:ml-[272px]">
        <Topbar onMenuOpen={() => setSidebarOpen(true)} />
        <main className="flex-1 p-4 sm:p-6 xl:p-8">
          <div className="mx-auto max-w-[1500px]">
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-brand-700">Quản lý nhân sự</p>
                <h1 className="mt-1 text-2xl font-bold tracking-[-0.04em] text-slate-900 sm:text-3xl">Danh sách huấn luyện viên</h1>
                <p className="mt-2 text-xs text-slate-500 sm:text-sm">Quản lý hồ sơ PT, chuyên môn, trạng thái và thông tin liên hệ.</p>
              </div>
              <Link to="/admin/trainers/new" className="inline-flex h-10 w-fit items-center gap-2 rounded-xl bg-brand-800 px-4 text-xs font-bold text-white no-underline shadow-[0_6px_18px_rgb(7_81_41/18%)] transition hover:bg-brand-900">
                <Icon name="addUser" className="size-4" />
                Thêm PT mới
              </Link>
            </div>

            <section className="mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((item) => <StatCard key={item.label} {...item} />)}
            </section>

            <Filters filters={filters} setFilters={setFilters} />

            {error ? (
              <div className="mb-5 rounded-2xl border border-red-100 bg-red-50 p-4 text-sm text-red-700">
                <strong>Lỗi:</strong> {error}
                <button type="button" onClick={loadTrainers} className="ml-3 font-bold underline">Thử lại</button>
              </div>
            ) : null}

            <TrainersTable rows={trainers} loading={loading} onStatusChange={handleStatusChange} />
            <Pagination pagination={pagination} setFilters={setFilters} />
          </div>
        </main>
        <footer className="flex flex-col items-center justify-between gap-2 border-t border-slate-200 bg-white px-6 py-4 text-[10px] text-slate-400 sm:flex-row">
          <p>© 2026 GYM PRO Vietnam · Trainer Management</p>
          <div className="flex gap-5">
            <a href="#">Điều khoản</a>
            <a href="#">Hỗ trợ</a>
          </div>
        </footer>
      </div>
    </div>
  );
}
