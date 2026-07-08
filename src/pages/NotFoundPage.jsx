import { Link } from "react-router";
import { ROUTES } from "../constants/routes";

export default function NotFoundPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#f6f8f6] px-4 text-slate-900">
      <section className="max-w-lg rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-700">404 Not Found</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-[-0.05em]">Không tìm thấy trang</h1>
        <p className="mt-3 text-sm leading-6 text-slate-500">
          Đường dẫn bạn truy cập không tồn tại hoặc đã được thay đổi trong hệ thống GYM PRO.
        </p>
        <Link
          to={ROUTES.public.home}
          className="mt-6 inline-flex h-11 items-center justify-center rounded-xl bg-brand-800 px-5 text-xs font-bold text-white no-underline transition hover:bg-brand-900"
        >
          Về trang chủ
        </Link>
      </section>
    </main>
  );
}
