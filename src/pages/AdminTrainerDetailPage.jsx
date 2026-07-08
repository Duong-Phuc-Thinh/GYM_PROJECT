import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { Icon, Sidebar, Topbar } from "./AdminPage";
import { getTrainer, updateTrainerStatus } from "../services/trainerService";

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

function InfoCard({ label, value, icon }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-xl bg-brand-50 text-brand-700">
          <Icon name={icon} className="size-5" />
        </span>
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">{label}</p>
          <p className="mt-1 text-sm font-extrabold text-slate-900">{value || "Chưa cập nhật"}</p>
        </div>
      </div>
    </article>
  );
}

export default function AdminTrainerDetailPage() {
  const { trainerId } = useParams();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [trainer, setTrainer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadTrainer() {
    setLoading(true);
    setError("");

    try {
      const response = await getTrainer(trainerId);
      setTrainer(response.data);
    } catch (err) {
      setError(err.message || "Không tải được chi tiết PT.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTrainer();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trainerId]);

  async function handleStatusChange(event) {
    setError("");
    try {
      const response = await updateTrainerStatus(trainerId, event.target.value);
      setTrainer(response.data);
    } catch (err) {
      setError(err.message || "Không cập nhật được trạng thái PT.");
    }
  }

  const name = trainer?.user?.full_name || `User #${trainer?.user_id || ""}`;
  const status = trainer ? statusMeta[trainer.status] || statusMeta.INACTIVE : statusMeta.INACTIVE;

  return (
    <div className="min-h-screen bg-[#f6f8f6] text-slate-900">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} activeSection="trainers" />
      <div className="flex min-h-screen flex-col lg:ml-[272px]">
        <Topbar onMenuOpen={() => setSidebarOpen(true)} />
        <main className="flex-1 p-4 sm:p-6 xl:p-8">
          <div className="mx-auto max-w-5xl">
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-slate-400">
                  <Link to="/admin/trainers" className="text-brand-700 no-underline">Huấn luyện viên</Link>
                  <span>/</span>
                  <span>Chi tiết</span>
                </div>
                <h1 className="mt-2 text-2xl font-bold tracking-[-0.04em] text-slate-900 sm:text-3xl">Chi tiết hồ sơ PT</h1>
              </div>

              {trainer ? (
                <Link to={`/admin/trainers/${trainer.id}/edit`} className="inline-flex h-10 w-fit items-center gap-2 rounded-xl bg-brand-800 px-4 text-xs font-bold text-white no-underline shadow-[0_6px_18px_rgb(7_81_41/18%)] transition hover:bg-brand-900">
                  <Icon name="edit" className="size-4" />
                  Sửa hồ sơ
                </Link>
              ) : null}
            </div>

            {error ? (
              <div className="mb-5 rounded-2xl border border-red-100 bg-red-50 p-4 text-sm text-red-700">
                <strong>Lỗi:</strong> {error}
                <button type="button" onClick={loadTrainer} className="ml-3 font-bold underline">Thử lại</button>
              </div>
            ) : null}

            {loading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((item) => <div key={item} className="h-24 animate-pulse rounded-2xl bg-slate-100" />)}
              </div>
            ) : trainer ? (
              <>
                <section className="mb-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-4">
                      {trainer.user?.avatar_url ? (
                        <img src={trainer.user.avatar_url} alt={name} className="size-20 rounded-3xl object-cover" />
                      ) : (
                        <span className="grid size-20 place-items-center rounded-3xl bg-brand-50 text-xl font-extrabold text-brand-700">
                          {getInitials(name)}
                        </span>
                      )}
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-brand-700">{trainer.trainer_code}</p>
                        <h2 className="mt-1 text-2xl font-extrabold tracking-[-0.04em] text-slate-900">{name}</h2>
                        <p className="mt-2 text-sm text-slate-500">{trainer.specialization}</p>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 sm:items-end">
                      <span className={`inline-flex w-fit rounded-full px-3 py-1.5 text-xs font-bold ${status.className}`}>{status.label}</span>
                      <select value={trainer.status} onChange={handleStatusChange} className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-slate-600 outline-none">
                        <option value="ACTIVE">Đang hoạt động</option>
                        <option value="INACTIVE">Ngưng hoạt động</option>
                        <option value="ON_LEAVE">Nghỉ phép</option>
                      </select>
                    </div>
                  </div>
                </section>

                <section className="mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  <InfoCard label="User ID" value={trainer.user_id} icon="users" />
                  <InfoCard label="Kinh nghiệm" value={`${trainer.experience_years} năm`} icon="trend" />
                  <InfoCard label="Ngày vào làm" value={trainer.hire_date} icon="calendar" />
                  <InfoCard label="Email" value={trainer.user?.email} icon="receipt" />
                </section>

                <section className="grid gap-5 lg:grid-cols-2">
                  <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <h3 className="text-base font-extrabold text-slate-900">Tiểu sử</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-600">{trainer.biography || "Chưa cập nhật tiểu sử."}</p>
                  </article>

                  <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <h3 className="text-base font-extrabold text-slate-900">Chứng chỉ</h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {trainer.certifications?.length ? trainer.certifications.map((item) => (
                        <span key={item} className="rounded-full bg-brand-50 px-3 py-1.5 text-xs font-bold text-brand-700">{item}</span>
                      )) : <p className="text-sm text-slate-500">Chưa cập nhật chứng chỉ.</p>}
                    </div>
                  </article>
                </section>
              </>
            ) : null}
          </div>
        </main>
      </div>
    </div>
  );
}
