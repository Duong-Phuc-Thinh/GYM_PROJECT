import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { Icon, Sidebar, Topbar } from "./AdminPage";
import { createTrainer, getTrainer, updateTrainer } from "../services/trainerService";

const statusOptions = [
  ["ACTIVE", "Đang hoạt động"],
  ["INACTIVE", "Ngưng hoạt động"],
  ["ON_LEAVE", "Nghỉ phép"],
];

const initialForm = {
  user_id: "",
  trainer_code: "",
  specialization: "",
  experience_years: "0",
  biography: "",
  certifications: "",
  hire_date: "",
  status: "ACTIVE",
};

function toFormState(trainer) {
  return {
    user_id: String(trainer.user_id || ""),
    trainer_code: trainer.trainer_code || "",
    specialization: trainer.specialization || "",
    experience_years: String(trainer.experience_years ?? 0),
    biography: trainer.biography || "",
    certifications: Array.isArray(trainer.certifications) ? trainer.certifications.join(", ") : "",
    hire_date: trainer.hire_date || "",
    status: trainer.status || "ACTIVE",
  };
}

function Field({ label, required = false, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[11px] font-bold text-slate-500">
        {label}
        {required ? <span className="text-red-500"> *</span> : null}
      </span>
      {children}
    </label>
  );
}

const inputClassName = "h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-brand-600 focus:ring-3 focus:ring-brand-600/10";

export default function AdminTrainerFormPage() {
  const { trainerId } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(trainerId);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(isEditMode);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState([]);

  useEffect(() => {
    if (!isEditMode) return;

    async function loadTrainer() {
      setLoading(true);
      setError("");

      try {
        const response = await getTrainer(trainerId);
        setForm(toFormState(response.data));
      } catch (err) {
        setError(err.message || "Không tải được thông tin PT.");
      } finally {
        setLoading(false);
      }
    }

    loadTrainer();
  }, [isEditMode, trainerId]);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setFieldErrors([]);
  }

  function toPayload() {
    return {
      user_id: Number(form.user_id),
      trainer_code: form.trainer_code,
      specialization: form.specialization,
      experience_years: Number(form.experience_years || 0),
      biography: form.biography,
      certifications: form.certifications.split(",").map((item) => item.trim()).filter(Boolean),
      hire_date: form.hire_date || null,
      status: form.status,
    };
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    setFieldErrors([]);

    try {
      const response = isEditMode ? await updateTrainer(trainerId, toPayload()) : await createTrainer(toPayload());
      navigate(`/admin/trainers/${response.data.id}`);
    } catch (err) {
      setError(err.message || "Không lưu được hồ sơ PT.");
      setFieldErrors(err.errors || []);
    } finally {
      setSubmitting(false);
    }
  }

  const pageTitle = isEditMode ? "Sửa hồ sơ PT" : "Thêm PT mới";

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
                  <span>{pageTitle}</span>
                </div>
                <h1 className="mt-2 text-2xl font-bold tracking-[-0.04em] text-slate-900 sm:text-3xl">{pageTitle}</h1>
                <p className="mt-2 text-sm text-slate-500">
                  Form này chỉ tạo/cập nhật `trainer_profiles`. `user_id` phải là user đã tồn tại từ module Auth/RBAC.
                </p>
              </div>
            </div>

            {error ? (
              <div className="mb-5 rounded-2xl border border-red-100 bg-red-50 p-4 text-sm text-red-700">
                <strong>Lỗi:</strong> {error}
                {fieldErrors.length ? (
                  <ul className="mt-2 list-inside list-disc">
                    {fieldErrors.map((item) => <li key={`${item.field}-${item.message}`}>{item.field}: {item.message}</li>)}
                  </ul>
                ) : null}
              </div>
            ) : null}

            <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              {loading ? (
                <div className="space-y-4">
                  {[1, 2, 3, 4].map((item) => <div key={item} className="h-12 animate-pulse rounded-xl bg-slate-100" />)}
                </div>
              ) : (
                <div className="grid gap-4 md:grid-cols-2">
                  <Field label="User ID" required>
                    <input name="user_id" type="number" min="1" value={form.user_id} onChange={updateField} required placeholder="Ví dụ: 12" className={inputClassName} />
                  </Field>

                  <Field label="Mã PT" required>
                    <input name="trainer_code" value={form.trainer_code} onChange={updateField} required placeholder="PT-2026-001" className={`${inputClassName} uppercase`} />
                  </Field>

                  <Field label="Chuyên môn" required>
                    <input name="specialization" value={form.specialization} onChange={updateField} required placeholder="Gym, Yoga, Boxing..." className={inputClassName} />
                  </Field>

                  <Field label="Số năm kinh nghiệm" required>
                    <input name="experience_years" type="number" min="0" value={form.experience_years} onChange={updateField} required className={inputClassName} />
                  </Field>

                  <Field label="Ngày vào làm">
                    <input name="hire_date" type="date" value={form.hire_date} onChange={updateField} className={inputClassName} />
                  </Field>

                  <Field label="Trạng thái" required>
                    <select name="status" value={form.status} onChange={updateField} className={inputClassName}>
                      {statusOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                    </select>
                  </Field>

                  <Field label="Chứng chỉ">
                    <input name="certifications" value={form.certifications} onChange={updateField} placeholder="ACE, NASM, Yoga Alliance..." className={inputClassName} />
                  </Field>

                  <div className="md:col-span-2">
                    <Field label="Tiểu sử">
                      <textarea
                        name="biography"
                        value={form.biography}
                        onChange={updateField}
                        rows={5}
                        placeholder="Mô tả kinh nghiệm, phong cách huấn luyện, thành tích..."
                        className="w-full resize-none rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-brand-600 focus:ring-3 focus:ring-brand-600/10"
                      />
                    </Field>
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-col justify-end gap-3 border-t border-slate-100 pt-5 sm:flex-row">
                <Link to="/admin/trainers" className="inline-flex h-11 items-center justify-center rounded-xl border border-slate-200 bg-white px-6 text-xs font-bold text-slate-700 no-underline transition hover:bg-slate-50">
                  Hủy
                </Link>
                <button disabled={loading || submitting} type="submit" className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-brand-800 px-6 text-xs font-bold text-white shadow-[0_8px_24px_rgb(7_81_41/18%)] transition hover:bg-brand-900 disabled:cursor-not-allowed disabled:opacity-60">
                  <Icon name="success" className="size-4" />
                  {submitting ? "Đang lưu..." : "Lưu hồ sơ PT"}
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}
