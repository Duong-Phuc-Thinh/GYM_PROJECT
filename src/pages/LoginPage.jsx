import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router";
import Brand from "../components/Brand";
import FormField from "../components/FormField";
import { EyeIcon, LockIcon, MailIcon } from "../components/Icons";
import { getHomePathByRole, getSession, loginUser } from "../lib/auth";

const testAccounts = [
  {
    label: "Hội viên",
    email: "member@gympro.vn",
    password: "member123",
    description: "Vào giao diện hội viên",
  },
  {
    label: "Admin",
    email: "admin@gympro.vn",
    password: "admin123",
    description: "Vào giao diện quản trị",
  },
];

function PasswordButton({ visible, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="absolute right-3 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-lg text-slate-400 transition hover:bg-brand-50 hover:text-brand-700"
      aria-label={visible ? "Ẩn mật khẩu" : "Hiển thị mật khẩu"}
    >
      <EyeIcon className="size-[18px]" />
    </button>
  );
}

function getRedirectPath(from, role) {
  const fallback = getHomePathByRole(role);

  if (!from || from === "/login" || from === "/register") {
    return fallback;
  }

  if (from.startsWith("/admin") && role !== "admin") {
    return fallback;
  }

  if (from.startsWith("/member") && role !== "member") {
    return fallback;
  }

  return from;
}

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from;
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    identifier: "member@gympro.vn",
    password: "member123",
  });

  const session = getSession();
  if (session) {
    return <Navigate to={getHomePathByRole(session.role)} replace />;
  }

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function fillTestAccount(account) {
    setError("");
    setForm({
      identifier: account.email,
      password: account.password,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!form.identifier.trim() || !form.password) {
      setError("Vui lòng nhập email/số điện thoại và mật khẩu.");
      return;
    }

    const result = loginUser(form);
    if (!result.ok) {
      setError(result.message);
      return;
    }

    navigate(getRedirectPath(from, result.user.role), { replace: true });
  }

  return (
    <main className="page-background flex min-h-screen items-center justify-center px-4 py-10 sm:px-6">
      <div className="w-full max-w-[460px]">
        <header className="mb-8 flex flex-col items-center text-center">
          <Brand centered />
          <p className="mt-2 text-sm text-slate-500">Hệ thống quản lý phòng tập thông minh</p>
        </header>

        <section className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_18px_50px_rgb(30_51_39/9%)] sm:p-8" aria-labelledby="login-title">
          <div className="mb-7">
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-700">Chào mừng trở lại</p>
            <h1 id="login-title" className="text-[26px] font-bold tracking-[-0.035em] text-slate-900">Đăng nhập</h1>
            <p className="mt-2 text-sm leading-6 text-slate-500">Chọn tài khoản test để vào đúng giao diện admin hoặc hội viên.</p>
          </div>

          <div className="mb-5 rounded-2xl border border-brand-100 bg-brand-50 p-4 text-xs text-brand-800">
            <p className="font-bold">Tài khoản test có sẵn</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {testAccounts.map((account) => (
                <button
                  key={account.email}
                  type="button"
                  onClick={() => fillTestAccount(account)}
                  className="rounded-xl border border-brand-100 bg-white px-3 py-3 text-left transition hover:-translate-y-0.5 hover:border-brand-600 hover:shadow-sm"
                >
                  <span className="block font-bold text-slate-900">{account.label}</span>
                  <span className="mt-1 block text-[11px] text-slate-500">{account.description}</span>
                  <span className="mt-2 block font-semibold text-brand-700">{account.email}</span>
                  <span className="block text-slate-500">Mật khẩu: {account.password}</span>
                </button>
              ))}
            </div>
          </div>

          {error && (
            <div className="mb-5 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-xs font-semibold text-red-600">
              {error}
            </div>
          )}

          <form className="space-y-5" onSubmit={handleSubmit}>
            <FormField
              id="identifier"
              label="Email hoặc số điện thoại"
              icon={MailIcon}
              type="text"
              name="identifier"
              autoComplete="username"
              placeholder="Nhập email hoặc số điện thoại"
              value={form.identifier}
              onChange={updateField}
            />

            <FormField
              id="login-password"
              label="Mật khẩu"
              icon={LockIcon}
              trailing={<PasswordButton visible={showPassword} onToggle={() => setShowPassword((value) => !value)} />}
              type={showPassword ? "text" : "password"}
              name="password"
              autoComplete="current-password"
              placeholder="Nhập mật khẩu"
              value={form.password}
              onChange={updateField}
            />

            <div className="flex items-center justify-between gap-4 text-xs">
              <label className="flex cursor-pointer items-center gap-2.5 text-slate-600">
                <input type="checkbox" className="size-4 rounded border-slate-300 accent-brand-700" />
                <span>Nhớ đăng nhập</span>
              </label>
              <a href="#" className="font-semibold text-brand-700 no-underline hover:underline">Quên mật khẩu?</a>
            </div>

            <button className="primary-button" type="submit">Đăng nhập</button>
          </form>

          <div className="mt-7 border-t border-slate-100 pt-6 text-center text-sm text-slate-500">
            Chưa có tài khoản?{" "}
            <Link to="/register" className="font-bold text-brand-700 no-underline hover:underline">Đăng ký ngay</Link>
          </div>
        </section>

        <footer className="mt-7 text-center text-[11px] leading-5 text-slate-400">
          <p>© 2026 GYM PRO Vietnam</p>
          <div className="mt-1 flex justify-center gap-4">
            <a href="#" className="hover:text-slate-600">Điều khoản</a>
            <a href="#" className="hover:text-slate-600">Hỗ trợ</a>
          </div>
        </footer>
      </div>
    </main>
  );
}
