import { useState } from "react";
import { Link, Navigate } from "react-router";
import MemberLayout from "../components/MemberLayout";
import { ArrowRightIcon, CardIcon, ShieldIcon, ShoppingBagIcon } from "../components/Icons";
import { getSession } from "../lib/auth";

const orderItems = [
  {
    id: "whey-isolate",
    name: "Whey Protein Isolate - 2kg",
    quantity: 1,
    price: 1450000,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBiInix6zXlBMfxLyZ-sNLlhHO_FUkJnHj0Jrez9P-oDwgcTlxUfnFbXQgs_TT0QIuhcD87QIvCG1esOq5jr97S3NUxF8BKdM0G6RPm3klaOMPrvEhl6rumM5o_WwizAVUEvigTm9k1qjeT83rOf8zyLgI0uFuGMbz8GsZHTV7sxxMq6ayBrJfaDUxkKHHZX2v7KuoqAEQjJUTh_1bobqycXDOVDREeOr5ikTmfGHCzpWVoxBm8O0GfAw",
  },
  {
    id: "resistance-band",
    name: "Dây kháng lực cao cấp",
    quantity: 2,
    price: 150000,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC6KfcvFEF7T3YO9Wz--hkQMeWCkb2pc8B_RV8RwlfhSy2wX8SMN_cNQb_NLUwLhk1DrMS-wnyJ1RBz36XszlBuwrTdHCCDh0k_2bSUS4vp0s9KDommtIZbgKNFe_N_R3CkrdBsppjm6UOpH-JwvL6McGfuiTFE_doJxU1ny_Q54nHxrDkG3rLZQdzVATm8SsoRdw4X-VYhglEjtFFte3Lrpcgp28yt3orheC2Xqembumi_OpI3oYQubw",
  },
];

const paymentMethods = [
  {
    value: "cod",
    icon: "🚚",
    title: "Thanh toán khi nhận hàng (COD)",
    description: "Thanh toán bằng tiền mặt khi shipper giao hàng.",
  },
  {
    value: "bank",
    icon: "🏦",
    title: "Chuyển khoản ngân hàng",
    description: "Nhận thông tin tài khoản sau khi đặt hàng.",
  },
  {
    value: "wallet",
    icon: "📱",
    title: "Ví điện tử (Momo/ZaloPay)",
    description: "Thanh toán nhanh qua ứng dụng di động.",
  },
];

function formatCurrency(value) {
  return `${value.toLocaleString("vi-VN")} VNĐ`;
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-bold text-slate-600">{label}</span>
      {children}
    </label>
  );
}

function inputClassName() {
  return "h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-brand-600 focus:ring-3 focus:ring-brand-600/10";
}

function RecipientForm({ form, onChange }) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5 flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-xl bg-brand-50 text-brand-700">👤</span>
        <h2 className="text-lg font-extrabold tracking-[-0.03em] text-slate-900">Thông tin người nhận</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Họ tên">
          <input className={inputClassName()} name="fullName" value={form.fullName} onChange={onChange} />
        </Field>
        <Field label="Số điện thoại">
          <input className={inputClassName()} name="phone" value={form.phone} onChange={onChange} />
        </Field>
      </div>
    </section>
  );
}

function AddressForm({ form, onChange }) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5 flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-xl bg-brand-50 text-brand-700">📍</span>
        <h2 className="text-lg font-extrabold tracking-[-0.03em] text-slate-900">Địa chỉ giao hàng</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Tỉnh/Thành phố">
          <select className={inputClassName()} name="city" value={form.city} onChange={onChange}>
            <option>Hồ Chí Minh</option>
            <option>Hà Nội</option>
            <option>Đà Nẵng</option>
          </select>
        </Field>
        <Field label="Quận/Huyện">
          <select className={inputClassName()} name="district" value={form.district} onChange={onChange}>
            <option>Quận 1</option>
            <option>Quận 3</option>
            <option>Quận Bình Thạnh</option>
          </select>
        </Field>
        <Field label="Phường/Xã">
          <input className={inputClassName()} name="ward" value={form.ward} onChange={onChange} placeholder="Nhập phường/xã" />
        </Field>
        <Field label="Địa chỉ cụ thể">
          <input className={inputClassName()} name="address" value={form.address} onChange={onChange} placeholder="Số nhà, tên đường..." />
        </Field>
      </div>
    </section>
  );
}

function PaymentMethod({ value, onChange }) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5 flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-xl bg-brand-50 text-brand-700">
          <CardIcon className="size-5" />
        </span>
        <h2 className="text-lg font-extrabold tracking-[-0.03em] text-slate-900">Phương thức thanh toán</h2>
      </div>

      <div className="space-y-3">
        {paymentMethods.map((method) => {
          const selected = value === method.value;
          return (
            <label
              key={method.value}
              className={`flex cursor-pointer items-center gap-4 rounded-2xl border p-4 transition ${
                selected ? "border-brand-700 bg-brand-50 text-brand-900" : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              <input type="radio" name="paymentMethod" value={method.value} checked={selected} onChange={onChange} className="text-brand-700 focus:ring-brand-700" />
              <span className="text-2xl">{method.icon}</span>
              <span className="flex-1">
                <span className="block text-sm font-bold">{method.title}</span>
                <span className="mt-1 block text-xs text-slate-500">{method.description}</span>
              </span>
            </label>
          );
        })}
      </div>
    </section>
  );
}

function OrderNotes({ value, onChange }) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5 flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-xl bg-brand-50 text-brand-700">📝</span>
        <h2 className="text-lg font-extrabold tracking-[-0.03em] text-slate-900">Ghi chú đơn hàng</h2>
      </div>
      <textarea
        name="note"
        value={value}
        onChange={onChange}
        placeholder="Lưu ý cho người bán hoặc shipper..."
        rows={3}
        className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-brand-600 focus:ring-3 focus:ring-brand-600/10"
      />
    </section>
  );
}

function CheckoutSummary({ paymentMethod }) {
  const subtotal = 1750000;
  const shipping = 30000;
  const discount = 50000;
  const total = subtotal + shipping - discount;

  return (
    <aside className="lg:col-span-4">
      <div className="sticky top-24 space-y-4">
        <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="border-b border-slate-100 pb-4 text-xl font-extrabold tracking-[-0.04em] text-slate-900">Tóm tắt đơn hàng</h2>

          <div className="mt-5 max-h-[320px] space-y-4 overflow-y-auto pr-1">
            {orderItems.map((item) => (
              <article key={item.id} className="flex items-start gap-4">
                <div className="size-16 shrink-0 overflow-hidden rounded-2xl bg-slate-100">
                  <img src={item.image} alt={item.name} className="size-full object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-bold text-slate-900">{item.name}</h3>
                  <p className="mt-1 text-xs text-slate-500">Số lượng: {item.quantity}</p>
                  <p className="mt-2 text-right text-sm font-extrabold text-brand-700">{formatCurrency(item.price * item.quantity)}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-5 space-y-3 border-t border-slate-100 pt-5 text-sm">
            <div className="flex justify-between text-slate-500">
              <span>Tạm tính</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>Phí vận chuyển</span>
              <span>{formatCurrency(shipping)}</span>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>Giảm giá</span>
              <span className="font-bold text-red-600">-{formatCurrency(discount)}</span>
            </div>
            <div className="flex items-center justify-between border-t border-slate-100 pt-4">
              <span className="text-lg font-extrabold text-slate-900">Tổng cộng</span>
              <span className="text-2xl font-extrabold tracking-[-0.04em] text-brand-800">{formatCurrency(total)}</span>
            </div>
          </div>

          <Link to="/member/order-success" className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-brand-800 px-5 text-sm font-bold text-white no-underline shadow-[0_10px_28px_rgb(7_81_41/18%)] transition hover:bg-brand-900">
            Đặt hàng ngay
            <ArrowRightIcon className="size-4" />
          </Link>

          <p className="mt-4 text-center text-[11px] leading-5 text-slate-400">
            Bằng cách nhấn đặt hàng, bạn đồng ý với các <a href="#" className="font-bold text-brand-700">Điều khoản dịch vụ</a> của chúng tôi.
          </p>
        </section>

        <section className="grid grid-cols-2 gap-3 rounded-3xl border border-slate-200 bg-white p-4 text-xs font-bold text-slate-600 shadow-sm">
          <div className="flex items-center justify-center gap-2">
            <ShieldIcon className="size-4 text-brand-700" />
            Bảo mật SSL
          </div>
          <div className="flex items-center justify-center gap-2 border-l border-slate-100">
            <ShoppingBagIcon className="size-4 text-brand-700" />
            Đổi trả 7 ngày
          </div>
        </section>

        {paymentMethod !== "cod" && (
          <section className="rounded-3xl border border-amber-100 bg-amber-50 p-4 text-xs font-semibold leading-5 text-amber-800">
            Sau khi đặt hàng, hệ thống sẽ hiển thị thông tin thanh toán cho phương thức đã chọn.
          </section>
        )}
      </div>
    </aside>
  );
}

export default function MemberCheckoutPage() {
  const session = getSession();
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [form, setForm] = useState({
    fullName: "Nguyễn Văn A",
    phone: "0901 234 567",
    city: "Hồ Chí Minh",
    district: "Quận 1",
    ward: "",
    address: "",
    note: "",
  });

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  const statusLabel = paymentMethod === "cod" ? "Sẵn sàng vận chuyển" : "Đang chờ thanh toán";

  return (
    <MemberLayout activeKey="cart">
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="mb-2 flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-400">
            <Link to="/member/cart" className="text-slate-500 no-underline hover:text-brand-700">Giỏ hàng</Link>
            <span>/</span>
            <span className="text-slate-900">Thanh toán</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-[-0.05em] text-slate-900 sm:text-4xl">Thanh toán</h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-500">Hoàn tất đơn hàng của bạn để bắt đầu tập luyện.</p>
        </div>

        <div className={`inline-flex w-fit items-center gap-2 rounded-2xl border px-4 py-3 text-xs font-bold ${
          paymentMethod === "cod" ? "border-sky-100 bg-sky-50 text-sky-700" : "border-amber-100 bg-amber-50 text-amber-800"
        }`}>
          <span>{paymentMethod === "cod" ? "🚚" : "⏳"}</span>
          {statusLabel}
        </div>
      </div>

      <section className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-8">
          <RecipientForm form={form} onChange={updateField} />
          <AddressForm form={form} onChange={updateField} />
          <PaymentMethod value={paymentMethod} onChange={(event) => setPaymentMethod(event.target.value)} />
          <OrderNotes value={form.note} onChange={updateField} />
        </div>

        <CheckoutSummary paymentMethod={paymentMethod} />
      </section>
    </MemberLayout>
  );
}
