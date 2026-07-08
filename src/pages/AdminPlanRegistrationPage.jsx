import { useState } from "react";
import { Link } from "react-router";
import { Icon, Sidebar, Topbar } from "./AdminPage";

const paymentMethods = [
  { id: "cash", label: "Tiền mặt", icon: "payment" },
  { id: "transfer", label: "Chuyển khoản", icon: "bank" },
  { id: "card", label: "Thẻ ATM / POS", icon: "payment" },
];

const serviceSummary = [
  ["Sử dụng hồ bơi", "Có"],
  ["Xông hơi", "Có"],
  ["Buổi tập PT", "12 buổi"],
  ["Khăn tập", "Miễn phí"],
];

function FieldLabel({ children, required = false }) {
  return (
    <label className="mb-2 block text-xs font-semibold text-slate-500">
      {children} {required && <span className="text-red-500">*</span>}
    </label>
  );
}

function SelectField({ children, defaultValue }) {
  return (
    <div className="relative">
      <select
        defaultValue={defaultValue}
        className="h-12 w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 pr-11 text-sm text-slate-700 outline-none transition focus:border-brand-600 focus:ring-3 focus:ring-brand-600/10"
      >
        {children}
      </select>
      <Icon name="chevronRight" className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 rotate-90 text-slate-400" />
    </div>
  );
}

function TextInput({ type = "text", value, readOnly = false, disabled = false, align = "left" }) {
  return (
    <input
      type={type}
      defaultValue={value}
      readOnly={readOnly}
      disabled={disabled}
      className={`h-12 w-full rounded-xl border border-slate-200 px-4 text-sm outline-none transition focus:border-brand-600 focus:ring-3 focus:ring-brand-600/10 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400 ${readOnly ? "bg-slate-50 font-bold text-slate-800" : "bg-white text-slate-700"} ${align === "right" ? "text-right" : ""}`}
    />
  );
}

function SectionCard({ title, icon, children }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_1px_3px_rgb(15_23_42/3%)] sm:p-6">
      <div className="mb-6 flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-xl bg-brand-50 text-brand-700">
          <Icon name={icon} className="size-5" />
        </span>
        <h2 className="text-base font-bold text-slate-900">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function WarningBanner() {
  return (
    <div className="mb-5 flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-amber-900">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-amber-100 text-amber-700">
        <Icon name="warning" className="size-5" />
      </span>
      <div>
        <p className="text-sm font-bold">Thông báo gia hạn</p>
        <p className="mt-1 text-xs leading-5 text-amber-800">
          Hội viên đang có gói hoạt động đến ngày <strong className="underline">15/10/2024</strong>. Gói mới sẽ được nối tiếp tự động sau ngày này.
        </p>
      </div>
    </div>
  );
}

function BasicInfoSection() {
  return (
    <SectionCard title="Thông tin cơ bản" icon="addUser">
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <FieldLabel required>Hội viên</FieldLabel>
          <SelectField defaultValue="1">
            <option value="">Chọn hội viên theo tên / số điện thoại</option>
            <option value="1">Lê Minh Hoàng - 0901234567</option>
            <option value="2">Trần Thị Mai - 0987654321</option>
            <option value="3">Phạm Tuấn Anh - 0911223344</option>
          </SelectField>
        </div>

        <div>
          <FieldLabel required>Gói tập</FieldLabel>
          <SelectField defaultValue="6m">
            <option value="">Chọn gói tập</option>
            <option value="6m">Gói Platinum 06 tháng - kèm PT</option>
            <option value="12m">Gói Diamond 12 tháng - full tiện ích</option>
            <option value="1m">Gói Basic 01 tháng</option>
          </SelectField>
        </div>

        <div>
          <FieldLabel>Ngày bắt đầu</FieldLabel>
          <div className="relative">
            <TextInput type="date" value="2024-10-16" />
            <Icon name="calendar" className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
          </div>
        </div>

        <div>
          <FieldLabel>Ngày kết thúc dự kiến</FieldLabel>
          <div className="relative">
            <TextInput value="16/04/2025" disabled />
            <Icon name="lock" className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
          </div>
        </div>
      </div>
    </SectionCard>
  );
}

function FinancialSection() {
  const [payment, setPayment] = useState("cash");

  return (
    <SectionCard title="Chi tiết tài chính" icon="payment">
      <div className="grid gap-5 md:grid-cols-3">
        <div>
          <FieldLabel>Giá gốc</FieldLabel>
          <TextInput value="12.000.000" readOnly align="right" />
        </div>
        <div>
          <FieldLabel>Giảm giá (%)</FieldLabel>
          <TextInput type="number" value="10" align="right" />
        </div>
        <div>
          <FieldLabel>Thành tiền</FieldLabel>
          <input
            type="text"
            readOnly
            defaultValue="10.800.000"
            className="h-12 w-full rounded-xl border border-brand-600 bg-brand-50 px-4 text-right text-sm font-extrabold text-brand-800 outline-none"
          />
        </div>
      </div>

      <div className="mt-7">
        <p className="mb-3 text-xs font-semibold text-slate-500">Phương thức thanh toán</p>
        <div className="grid gap-3 sm:grid-cols-3">
          {paymentMethods.map((item) => {
            const active = payment === item.id;
            return (
              <label
                key={item.id}
                className={`relative flex min-h-28 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 p-4 text-center transition ${active ? "border-brand-700 bg-brand-50 text-brand-800" : "border-slate-200 bg-white text-slate-500 hover:border-brand-300"}`}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={active}
                  onChange={() => setPayment(item.id)}
                  className="absolute right-3 top-3 text-brand-700 focus:ring-brand-700"
                />
                <Icon name={item.icon} className="mb-2 size-8" />
                <span className="text-xs font-bold">{item.label}</span>
              </label>
            );
          })}
        </div>
      </div>
    </SectionCard>
  );
}

function ContractNotesSection() {
  return (
    <SectionCard title="Ghi chú & Hợp đồng" icon="fileText">
      <div className="space-y-5">
        <div>
          <FieldLabel>Ghi chú đăng ký</FieldLabel>
          <textarea
            rows={6}
            placeholder="Nhập lưu ý đặc biệt về sức khỏe hoặc yêu cầu của khách hàng..."
            className="w-full resize-none rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-brand-600 focus:ring-3 focus:ring-brand-600/10"
          />
        </div>

        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-4">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">Tóm tắt dịch vụ</p>
          <ul className="space-y-3">
            {serviceSummary.map(([label, value]) => (
              <li key={label} className="flex items-center justify-between gap-4 text-xs text-slate-500">
                <span>{label}</span>
                <strong className="text-brand-700">{value}</strong>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <label className="flex items-start gap-3 text-xs text-slate-500">
            <input type="checkbox" className="mt-0.5 rounded border-slate-300 text-brand-700 focus:ring-brand-700" />
            <span>Tôi đã xác nhận các điều khoản hợp đồng</span>
          </label>
          <label className="flex items-start gap-3 text-xs text-slate-500">
            <input type="checkbox" defaultChecked className="mt-0.5 rounded border-slate-300 text-brand-700 focus:ring-brand-700" />
            <span>Gửi SMS xác nhận cho khách hàng</span>
          </label>
        </div>
      </div>
    </SectionCard>
  );
}

export default function AdminPlanRegistrationPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f6f8f6] text-slate-900">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} activeSection="members" />
      <div className="flex min-h-screen flex-col lg:ml-[272px]">
        <Topbar onMenuOpen={() => setSidebarOpen(true)} />

        <main className="flex-1 p-4 pb-28 sm:p-6 xl:p-8 lg:pb-8">
          <div className="mx-auto max-w-6xl">
            <nav className="mb-5 flex items-center gap-2 text-xs text-slate-400" aria-label="Đường dẫn">
              <Link to="/admin/members" className="font-semibold text-slate-500 hover:text-brand-700">Hội viên</Link>
              <Icon name="chevronRight" className="size-4" />
              <span className="font-bold text-slate-800">Đăng ký gói tập</span>
            </nav>

            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-brand-700">Hợp đồng hội viên</p>
                <h1 className="mt-1 text-2xl font-bold tracking-[-0.04em] text-slate-900 sm:text-3xl">Đăng ký gói tập mới</h1>
                <p className="mt-2 text-xs leading-5 text-slate-500 sm:text-sm">Điền thông tin để khởi tạo hợp đồng tập luyện cho hội viên.</p>
              </div>

              <div className="flex flex-wrap gap-2">
                <Link to="/admin/members" className="inline-flex h-10 items-center rounded-xl border border-slate-200 bg-white px-4 text-xs font-bold text-slate-600 no-underline transition hover:border-slate-300 hover:bg-slate-50">
                  Hủy bỏ
                </Link>
                <button type="button" className="inline-flex h-10 items-center gap-2 rounded-xl bg-brand-800 px-4 text-xs font-bold text-white shadow-[0_6px_18px_rgb(7_81_41/18%)] transition hover:bg-brand-900">
                  <Icon name="success" className="size-4" />
                  Xác nhận đăng ký
                </button>
              </div>
            </div>

            <WarningBanner />

            <section className="grid grid-cols-12 gap-5">
              <div className="col-span-12 space-y-5 lg:col-span-8">
                <BasicInfoSection />
                <FinancialSection />
              </div>
              <div className="col-span-12 lg:col-span-4">
                <ContractNotesSection />
              </div>
            </section>
          </div>
        </main>

        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white p-4 shadow-2xl lg:hidden">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-400">Thanh toán</p>
              <p className="text-lg font-extrabold text-brand-800">10.800.000 VNĐ</p>
            </div>
            <button type="button" className="h-11 rounded-xl bg-brand-800 px-5 text-xs font-bold text-white">Xác nhận</button>
          </div>
        </div>

        <footer className="flex flex-col items-center justify-between gap-2 border-t border-slate-200 bg-white px-6 py-4 text-[10px] text-slate-400 sm:flex-row">
          <p>© 2026 GYM PRO Vietnam · Phiên bản 2.1.0</p>
          <div className="flex gap-5">
            <a href="#">Điều khoản</a>
            <a href="#">Bảo mật</a>
            <a href="#">Hỗ trợ</a>
          </div>
        </footer>
      </div>
    </div>
  );
}
