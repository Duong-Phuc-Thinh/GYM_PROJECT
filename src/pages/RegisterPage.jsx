import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router";
import Brand from "../components/Brand";
import FormField from "../components/FormField";
import {
  ArrowRightIcon,
  CardIcon,
  CheckIcon,
  EyeIcon,
  LockIcon,
  MailIcon,
  PhoneIcon,
  ShieldIcon,
  UserIcon,
} from "../components/Icons";
import { getHomePathByRole, getSession, registerUser } from "../lib/auth";

const benefits = [
  {
    icon: CheckIcon,
    title: "Chọn role để test UI",
    description: "Đăng ký nhanh tài khoản hội viên hoặc admin ngay trên frontend.",
  },
  {
    icon: CardIcon,
    title: "Dữ liệu lưu localStorage",
    description: "Phù hợp giai đoạn dựng giao diện, chưa cần backend thật.",
  },
  {
    icon: ShieldIcon,
    title: "Có phân quyền mock",
    description: "Admin vào /admin, hội viên vào /member để kiểm tra giao diện riêng.",
  },
];

const roleOptions = [
  {
    value: "member",
    title: "Hội viên",
    description: "Test giao diện lịch tập, gói tập, calo và tiến độ cá nhân.",
  },
  {
    value: "admin",
    title: "Admin",
    description: "Test giao diện quản trị, hội viên, gói tập, PT và lịch lớp.",
  },
];

function PasswordButton({ visible, onToggle, label }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="absolute right-3 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-lg text-slate-400 transition hover:bg-brand-50 hover:text-brand-700"
      aria-label={label}
    >
      <EyeIcon className="size-[18px]" />
    </button>
  );
}

export default function RegisterPage() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [terms, setTerms] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    role: "member",
  });

  const session = getSession();
  if (session) {
    return <Navigate to={getHomePathByRole(session.role)} replace />;
  }

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!form.fullName.trim() || !form.email.trim() || !form.phone.trim() || !form.password) {
      setError("Vui lòng nhập đầy đủ họ tên, email, số điện thoại và mật khẩu.");
      return;
    }

    if (form.password.length < 6) {
      setError("Mật khẩu cần tối thiểu 6 ký tự trong bản test.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Mật khẩu xác nhận không khớp.");
      return;
    }

    if (!terms) {
      setError("Vui lòng xác nhận điều khoản sử dụng.");
      return;
    }

    const result = registerUser(form);
    if (!result.ok) {
      setError(result.message);
      return;
    }

    navigate(getHomePathByRole(result.user.role), { replace: true });
  }

  const selectedRoleLabel = form.role === "admin" ? "admin" : "hội viên";

  return (
    <main className="page-background grid min-h-screen place-items-center p-0 lg:p-8">
      <section className="grid min-h-screen w-full overflow-hidden bg-white lg:min-h-[760px] lg:max-w-[1180px] lg:grid-cols-[0.82fr_1.18fr] lg:rounded-3xl lg:border lg:border-brand-800/10 lg:shadow-[0_28px_70px_rgb(23_48_33/14%)]" aria-labelledby="register-title">
        <aside className="register-visual relative hidden overflow-hidden text-white lg:flex lg:flex-col lg:p-12">
          <div className="relative z-10 flex h-full flex-col">
            <Brand light />

            <div className="mt-[72px]">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-emerald-200">Tạo tài khoản test nhanh</p>
              <h1 className="text-[clamp(34px,3.2vw,45px)] font-bold leading-[1.14] tracking-[-0.045em]">
                Chọn role.<br />Vào đúng giao diện cần test.
              </h1>
              <p className="mt-5 max-w-[390px] text-[15px] leading-7 text-white/70">
                Bản hiện tại dùng localStorage để test UI. Khi làm backend, phần này sẽ được thay bằng API, JWT và phân quyền thật.
              </p>
            </div>

            <ul className="mt-11 space-y-6">
              {benefits.map(({ icon: Icon, title, description }) => (
                <li key={title} className="grid grid-cols-[42px_1fr] items-start gap-3.5">
                  <span className="grid size-[42px] place-items-center rounded-xl border border-white/15 bg-white/10 text-emerald-200">
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <strong className="block pt-0.5 text-sm font-semibold">{title}</strong>
                    <span className="mt-1 block text-xs leading-5 text-white/60">{description}</span>
                  </div>
                </li>
              ))}
            </ul>

            <p className="mt-auto pt-8 text-[11px] text-white/40">© 2026 GYM PRO Vietnam</p>
          </div>

          <span className="pointer-events-none absolute -bottom-24 -right-24 size-[350px] rounded-full border border-white/10 shadow-[0_0_0_55px_rgb(255_255_255/2.5%),0_0_0_110px_rgb(255_255_255/1.8%)]" />
        </aside>

        <div className="grid place-items-center px-5 py-8 sm:px-12 sm:py-12 lg:px-16">
          <div className="w-full max-w-[520px]">
            <div className="mb-10 lg:hidden">
              <Brand />
            </div>

            <header className="mb-7">
              <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-700">Tạo tài khoản test</p>
              <h2 id="register-title" className="text-[28px] font-bold tracking-[-0.04em] text-slate-900 sm:text-[30px]">Đăng ký tài khoản mới</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">Sau khi đăng ký, hệ thống tự đăng nhập và chuyển bạn vào đúng giao diện theo role đã chọn.</p>
            </header>

            {error && (
              <div className="mb-5 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-xs font-semibold text-red-600">
                {error}
              </div>
            )}

            <form className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2" onSubmit={handleSubmit}>
              <FormField
                id="full-name"
                label="Họ và tên"
                icon={UserIcon}
                className="sm:col-span-2"
                type="text"
                name="fullName"
                autoComplete="name"
                placeholder="Nguyễn Văn A"
                value={form.fullName}
                onChange={updateField}
              />

              <FormField
                id="register-email"
                label="Email"
                icon={MailIcon}
                type="email"
                name="email"
                autoComplete="email"
                placeholder="email@vidu.com"
                value={form.email}
                onChange={updateField}
              />

              <FormField
                id="phone"
                label="Số điện thoại"
                icon={PhoneIcon}
                type="tel"
                name="phone"
                autoComplete="tel"
                placeholder="0901234567"
                value={form.phone}
                onChange={updateField}
              />

              <div className="sm:col-span-2">
                <span className="auth-label">Role test</span>
                <div className="grid gap-3 sm:grid-cols-2">
                  {roleOptions.map((option) => {
                    const selected = form.role === option.value;
                    return (
                      <label
                        key={option.value}
                        className={`cursor-pointer rounded-2xl border p-4 transition ${
                          selected
                            ? "border-brand-700 bg-brand-50 shadow-[0_8px_24px_rgb(7_81_41/10%)]"
                            : "border-slate-200 bg-white hover:border-brand-200"
                        }`}
                      >
                        <input
                          type="radio"
                          name="role"
                          value={option.value}
                          checked={selected}
                          onChange={updateField}
                          className="sr-only"
                        />
                        <span className="flex items-center justify-between gap-3">
                          <span className="text-sm font-bold text-slate-900">{option.title}</span>
                          <span className={`grid size-5 place-items-center rounded-full border text-[10px] ${
                            selected ? "border-brand-700 bg-brand-700 text-white" : "border-slate-300 text-transparent"
                          }`}>
                            ✓
                          </span>
                        </span>
                        <span className="mt-2 block text-xs leading-5 text-slate-500">{option.description}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <FormField
                id="register-password"
                label="Mật khẩu"
                icon={LockIcon}
                className="sm:col-span-2"
                trailing={<PasswordButton visible={showPassword} onToggle={() => setShowPassword((value) => !value)} label={showPassword ? "Ẩn mật khẩu" : "Hiển thị mật khẩu"} />}
                type={showPassword ? "text" : "password"}
                name="password"
                autoComplete="new-password"
                placeholder="Tối thiểu 6 ký tự"
                value={form.password}
                onChange={updateField}
              />

              <FormField
                id="confirm-password"
                label="Xác nhận mật khẩu"
                icon={LockIcon}
                className="sm:col-span-2"
                trailing={<PasswordButton visible={showConfirmPassword} onToggle={() => setShowConfirmPassword((value) => !value)} label={showConfirmPassword ? "Ẩn mật khẩu xác nhận" : "Hiển thị mật khẩu xác nhận"} />}
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                autoComplete="new-password"
                placeholder="Nhập lại mật khẩu"
                value={form.confirmPassword}
                onChange={updateField}
              />

              <label className="flex cursor-pointer items-start gap-2.5 text-[11px] leading-[18px] text-slate-500 sm:col-span-2">
                <input
                  type="checkbox"
                  name="terms"
                  checked={terms}
                  onChange={(event) => setTerms(event.target.checked)}
                  className="mt-0.5 size-4 shrink-0 rounded border-slate-300 accent-brand-700"
                />
                <span>
                  Tôi đồng ý với <a href="#" className="font-semibold text-brand-700 no-underline hover:underline">Điều khoản sử dụng</a> và{" "}
                  <a href="#" className="font-semibold text-brand-700 no-underline hover:underline">Chính sách bảo mật</a> của GYM PRO.
                </span>
              </label>

              <button className="primary-button sm:col-span-2" type="submit">
                <span>Đăng ký và vào giao diện {selectedRoleLabel}</span>
                <ArrowRightIcon className="size-[18px]" />
              </button>
            </form>

            <p className="mt-6 text-center text-xs text-slate-500">
              Đã có tài khoản?{" "}
              <Link to="/login" className="font-bold text-brand-700 no-underline hover:underline">Đăng nhập</Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
