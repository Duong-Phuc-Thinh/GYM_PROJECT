import { Link, Navigate } from "react-router";
import MemberLayout from "../components/MemberLayout";
import { CheckIcon, ShoppingBagIcon } from "../components/Icons";
import { getSession } from "../lib/auth";

const orderItems = [
  {
    id: "whey-isolate",
    name: "Whey Protein Isolate - 2kg",
    quantity: 1,
    price: 1250000,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA5CnSfBY0pe3B_b-lO-JIX4RUg4S_TOySRGbgo2llr3U6qN-rsT5kRr-IRqifkABawaep-4iJw90MGgtqkOrm5uHaetv8cfc3OM6o_a627_pJvmGtPLj2b7BcWklgYusbARkfmmwH2SaRBYn3mQPBmEkgncFRgBaBn1O9nEtS5cr6o3L7sdWkJId1TOhNBJj8jhZ654b1vRFW2sFzEvXn-EtmzRfZQ3KSJH94n_y1wOOalIwiCwJvY7A",
  },
  {
    id: "lifting-straps",
    name: "Dây kéo lưng chuyên nghiệp",
    quantity: 2,
    price: 225000,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDX_VcYm8eq_n6603iOKdEKP_zV0qzXz0W0KKDjzhEUAgk4yMFu_D5uVVEJPHjt7ehMcBpXMhNDWvzSDS-lFF_p4AAH6X8RJue9pgbG2-XgSsRpV1LjilQmJcELe4lT0e-EPaFKwcFPgq64T2aO0dpR3E7zPZ_IhhFVOQE5Mc3RwBlqSX6YgAR9U63A1ctW1Rg97q4bB0BZQjPL_jtL0DIjabG-Hw7Bkmyn2lLyI3dJ1OLS2uzqGb1wmw",
  },
];

function formatCurrency(value) {
  return `${value.toLocaleString("vi-VN")} VNĐ`;
}

function ItemsSummary() {
  const total = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm md:col-span-8">
      <div className="border-b border-slate-100 bg-slate-50 px-5 py-4 sm:px-6">
        <h2 className="text-lg font-extrabold tracking-[-0.03em] text-slate-900">Chi tiết sản phẩm</h2>
      </div>

      <div className="divide-y divide-slate-100">
        {orderItems.map((item) => (
          <article key={item.id} className="flex items-center gap-4 p-5 transition hover:bg-slate-50 sm:gap-5 sm:p-6">
            <div className="size-20 shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
              <img src={item.image} alt={item.name} className="size-full object-cover" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="truncate text-base font-bold text-slate-900">{item.name}</h3>
              <p className="mt-1 text-xs text-slate-500">Số lượng: {item.quantity}</p>
            </div>
            <p className="text-right text-sm font-extrabold text-brand-700">{formatCurrency(item.price * item.quantity)}</p>
          </article>
        ))}
      </div>

      <div className="flex items-center justify-between gap-4 bg-slate-50 px-5 py-4 sm:px-6">
        <span className="text-sm text-slate-500">Tổng thanh toán (đã bao gồm thuế)</span>
        <span className="text-2xl font-extrabold tracking-[-0.04em] text-brand-800">{formatCurrency(total)}</span>
      </div>
    </section>
  );
}

function DeliveryInfo() {
  return (
    <aside className="space-y-5 md:col-span-4">
      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-4 flex items-center gap-3 text-brand-700">
          <span className="grid size-10 place-items-center rounded-xl bg-brand-50">🚚</span>
          <h2 className="text-lg font-extrabold tracking-[-0.03em]">Địa chỉ nhận hàng</h2>
        </div>
        <div className="space-y-2 text-sm">
          <p className="font-bold text-slate-900">Nguyễn Văn A</p>
          <p className="text-slate-500">0901 234 567</p>
          <p className="leading-6 text-slate-500">123 Đường Fitness, Phường Thể Thao, Quận 1, TP. Hồ Chí Minh</p>
        </div>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-4 flex items-center gap-3 text-brand-700">
          <span className="grid size-10 place-items-center rounded-xl bg-brand-50">📦</span>
          <h2 className="text-lg font-extrabold tracking-[-0.03em]">Trạng thái</h2>
        </div>
        <div className="inline-flex items-center gap-2 rounded-2xl bg-brand-50 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.12em] text-brand-800">
          <span>⏱</span>
          Đang xử lý
        </div>
        <p className="mt-4 text-xs leading-5 text-slate-500">Dự kiến giao hàng: 2-3 ngày làm việc.</p>
      </section>
    </aside>
  );
}

export default function MemberOrderSuccessPage() {
  const session = getSession();

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  return (
    <MemberLayout activeKey="cart">
      <section className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <div className="mx-auto grid size-24 place-items-center rounded-full bg-brand-100 text-brand-800 shadow-[0_18px_45px_rgb(7_81_41/14%)] animate-scale-in">
            <CheckIcon className="size-12" />
          </div>
          <h1 className="mt-6 text-3xl font-extrabold tracking-[-0.05em] text-slate-900 sm:text-4xl">Đặt hàng thành công!</h1>
          <p className="mt-2 text-lg font-extrabold text-brand-700">Mã đơn hàng: #GP-123456</p>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-500">
            Cảm ơn bạn đã mua sắm tại GYM PRO. Đơn hàng của bạn đang được xử lý và sẽ sớm được giao đến bạn.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-12">
          <ItemsSummary />
          <DeliveryInfo />
        </div>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button type="button" className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-6 text-sm font-bold text-slate-700 shadow-sm transition hover:bg-slate-50 sm:w-auto">
            👁
            Xem đơn hàng
          </button>
          <Link to="/member/shop" className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-brand-800 px-6 text-sm font-bold text-white no-underline shadow-[0_10px_28px_rgb(7_81_41/18%)] transition hover:bg-brand-900 sm:w-auto">
            <ShoppingBagIcon className="size-5" />
            Tiếp tục mua sắm
          </Link>
        </div>
      </section>
    </MemberLayout>
  );
}
