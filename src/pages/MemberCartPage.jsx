import { useMemo, useState } from "react";
import { Link, Navigate } from "react-router";
import MemberLayout from "../components/MemberLayout";
import { ArrowRightIcon, ShoppingBagIcon, ShoppingCartIcon } from "../components/Icons";
import { getSession } from "../lib/auth";

const initialCartItems = [
  {
    id: "whey-isolate",
    name: "Whey Protein Isolate 2kg",
    variant: "Socola",
    price: 1500000,
    quantity: 1,
    inStock: true,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA5K7tI_VMVKD32nZR7AYHp2pHH7BiZaEoNDrSCI_Z07Nrj3w1rGTY7Rd8ebtANL2gahAPrZ_JaKKRTcfp36ixwb_4y8tjtIvyLctOAfLPca6UMuZFFXCSBaqTJYXg_vEEfNni3dKeHNdjJhkpd1epEQQfZCnWyUSe_C4diqkzIk6wTlyLwBP0dxl24OuOfG3cWSzefig4kF5gK8baXyKC_2TnOcOkUF9oEgjz4UXYXp9jvu-2vucDVIg",
  },
  {
    id: "leather-belt",
    name: "Đai lưng tập Gym da thật",
    variant: "Size L",
    price: 850000,
    quantity: 1,
    inStock: false,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC4dqyni5FFO1-BqX2WP6SAw5KfK37yVVfVoMSNxzcoPY0IxZp-HymXU6t33_7KgbrCgFjvoGVtLSxL-K_Mq8LJtEqrodqfSWAQWtiW0X8Y5y1WtbH5Ul5z5aMCjFXyvrLa47Gx8mYAt5m-MvSajUR-XJluCqQp8z8pDfFTzfSfBb-dvk3ddFT3idtXPBAz3tNR-FtCxJJjxObXLgZwwV3UrUKUbB24CsfWqv6h4Twx3zEAgiVVgbdshQ",
  },
];

function formatCurrency(value) {
  return `${value.toLocaleString("vi-VN")} VNĐ`;
}

function QuantityControl({ item, onChange }) {
  const disabled = !item.inStock;

  return (
    <div className={`flex items-center justify-center gap-2 ${disabled ? "cursor-not-allowed opacity-45" : ""}`}>
      <button
        type="button"
        disabled={disabled || item.quantity <= 1}
        onClick={() => onChange(item.id, item.quantity - 1)}
        className="grid size-8 place-items-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        aria-label={`Giảm số lượng ${item.name}`}
      >
        −
      </button>
      <span className="w-8 text-center text-sm font-bold text-slate-900">{item.quantity}</span>
      <button
        type="button"
        disabled={disabled}
        onClick={() => onChange(item.id, item.quantity + 1)}
        className="grid size-8 place-items-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        aria-label={`Tăng số lượng ${item.name}`}
      >
        +
      </button>
    </div>
  );
}

function CartItemsTable({ items, onQuantityChange, onRemove, onClear }) {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xl font-extrabold tracking-[-0.04em] text-slate-900">Sản phẩm ({items.length})</h2>
        <button type="button" onClick={onClear} className="text-xs font-bold text-brand-700 transition hover:underline">
          Xóa tất cả
        </button>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] text-left">
            <thead className="hidden border-b border-slate-100 bg-slate-50 text-[10px] uppercase tracking-[0.12em] text-slate-400 md:table-header-group">
              <tr>
                <th className="px-5 py-4 font-bold">Sản phẩm</th>
                <th className="px-4 py-4 font-bold">Phân loại</th>
                <th className="px-4 py-4 font-bold">Giá</th>
                <th className="px-4 py-4 text-center font-bold">Số lượng</th>
                <th className="px-4 py-4 text-right font-bold">Tạm tính</th>
                <th className="px-5 py-4" />
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {items.map((item) => (
                <tr key={item.id} className="grid gap-3 p-4 transition hover:bg-slate-50 md:table-row md:p-0">
                  <td className="md:px-5 md:py-4">
                    <div className="flex items-center gap-4">
                      <div className={`size-16 shrink-0 overflow-hidden rounded-2xl bg-slate-100 ${!item.inStock ? "grayscale opacity-60" : ""}`}>
                        <img src={item.image} alt={item.name} className="size-full object-cover" />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-sm font-bold text-slate-900">{item.name}</p>
                          {!item.inStock && (
                            <span className="rounded-full bg-red-50 px-2 py-0.5 text-[10px] font-extrabold uppercase text-red-600">Hết hàng</span>
                          )}
                        </div>
                        <span className="mt-1 block text-xs text-slate-500 md:hidden">
                          {item.variant} · {formatCurrency(item.price)}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="hidden px-4 py-4 text-sm text-slate-500 md:table-cell">{item.variant}</td>
                  <td className="hidden px-4 py-4 text-sm font-semibold text-slate-700 md:table-cell">{formatCurrency(item.price)}</td>
                  <td className="md:px-4 md:py-4">
                    <QuantityControl item={item} onChange={onQuantityChange} />
                  </td>
                  <td className="hidden px-4 py-4 text-right text-sm font-extrabold text-brand-700 md:table-cell">
                    <span className={!item.inStock ? "opacity-50" : ""}>{formatCurrency(item.price * item.quantity)}</span>
                  </td>
                  <td className="md:px-5 md:py-4">
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        className="grid size-9 place-items-center rounded-xl text-red-500 transition hover:bg-red-50"
                        aria-label={`Xóa ${item.name}`}
                      >
                        🗑
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Link to="/member/shop" className="inline-flex items-center gap-2 text-sm font-bold text-brand-700 no-underline hover:underline">
        <span>←</span>
        Tiếp tục mua sắm
      </Link>
    </section>
  );
}

function OrderSummary({ subtotal, shippingFee, total, voucher, setVoucher, invalidVoucher, hasOutOfStock }) {
  return (
    <aside className="w-full xl:w-[400px] xl:shrink-0">
      <section className="sticky top-24 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="border-b border-slate-100 pb-4 text-xl font-extrabold tracking-[-0.04em] text-slate-900">Tóm tắt đơn hàng</h2>

        <div className="mt-5 space-y-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-500">Tạm tính</span>
            <span className="font-bold text-slate-900">{formatCurrency(subtotal)}</span>
          </div>

          <div>
            <label className="mb-2 block text-xs font-bold text-slate-500">Mã giảm giá</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={voucher}
                onChange={(event) => setVoucher(event.target.value)}
                className={`h-10 min-w-0 flex-1 rounded-xl border bg-white px-3 text-sm outline-none transition focus:border-brand-600 focus:ring-3 focus:ring-brand-600/10 ${invalidVoucher ? "border-red-300" : "border-slate-200"}`}
              />
              <button type="button" className="rounded-xl bg-brand-800 px-4 text-xs font-bold text-white transition hover:bg-brand-900">Áp dụng</button>
            </div>
            {invalidVoucher && (
              <p className="mt-2 flex items-center gap-1 text-xs font-semibold text-red-600">
                <span>!</span>
                Mã giảm giá không hợp lệ hoặc đã hết hạn
              </p>
            )}
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-500">Giảm giá</span>
            <span className="font-bold text-red-600">- 0 VNĐ</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-500">Phí vận chuyển</span>
            <span className="font-bold text-slate-900">{formatCurrency(shippingFee)}</span>
          </div>
        </div>

        <div className="mt-6 border-t border-slate-100 pt-5">
          <div className="flex items-center justify-between gap-4">
            <span className="text-lg font-extrabold text-slate-900">Tổng cộng</span>
            <span className="text-2xl font-extrabold tracking-[-0.04em] text-brand-800">{formatCurrency(total)}</span>
          </div>
          <p className="mt-1 text-right text-[11px] text-slate-400">(Đã bao gồm VAT nếu có)</p>
        </div>

        {hasOutOfStock && (
          <div className="mt-5 rounded-2xl border border-orange-100 bg-orange-50 px-4 py-3 text-xs font-semibold leading-5 text-orange-800">
            Có sản phẩm hết hàng trong giỏ. Đây là UI mock; khi làm backend có thể chặn thanh toán hoặc tự loại sản phẩm.
          </div>
        )}

        <Link to="/member/checkout" className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-brand-800 px-5 text-sm font-bold text-white no-underline shadow-[0_10px_28px_rgb(7_81_41/18%)] transition hover:bg-brand-900">
          Tiến hành thanh toán
          <ArrowRightIcon className="size-4" />
        </Link>

        <div className="mt-5 flex items-center justify-center gap-4 text-3xl text-slate-300">
          <span>💳</span>
          <span>💵</span>
          <span>🏦</span>
        </div>
      </section>
    </aside>
  );
}

function EmptyCart() {
  return (
    <section className="grid min-h-[560px] place-items-center rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center">
      <div>
        <ShoppingBagIcon className="mx-auto size-20 text-slate-300" />
        <h2 className="mt-5 text-2xl font-extrabold tracking-[-0.04em] text-slate-900">Giỏ hàng đang trống</h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
          Có vẻ như bạn chưa chọn sản phẩm nào. Hãy khám phá cửa hàng GYM PRO để bắt đầu đặt hàng.
        </p>
        <Link to="/member/shop" className="mt-6 inline-flex h-11 items-center justify-center rounded-xl bg-brand-800 px-5 text-sm font-bold text-white no-underline transition hover:bg-brand-900">
          Tiếp tục mua sắm
        </Link>
      </div>
    </section>
  );
}

export default function MemberCartPage() {
  const session = getSession();
  const [items, setItems] = useState(initialCartItems);
  const [voucher, setVoucher] = useState("WELCOME2024");
  const shippingFee = items.length ? 30000 : 0;

  const subtotal = useMemo(() => {
    return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [items]);
  const total = subtotal + shippingFee;
  const hasOutOfStock = items.some((item) => !item.inStock);
  const invalidVoucher = Boolean(voucher.trim());

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  function handleQuantityChange(id, quantity) {
    setItems((current) => current.map((item) => (item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item)));
  }

  function handleRemove(id) {
    setItems((current) => current.filter((item) => item.id !== id));
  }

  return (
    <MemberLayout activeKey="cart">
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-700">Đặt hàng sản phẩm</p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-[-0.05em] text-slate-900 sm:text-4xl">Giỏ hàng</h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-500">Kiểm tra sản phẩm, số lượng và tổng tiền trước khi thanh toán.</p>
        </div>

        <div className="relative w-fit">
          <span className="inline-flex h-11 items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 text-sm font-bold text-slate-700 shadow-sm">
            <ShoppingCartIcon className="size-5 text-brand-700" />
            {items.length} sản phẩm
          </span>
        </div>
      </div>

      {items.length ? (
        <div className="grid gap-6 xl:grid-cols-[1fr_400px]">
          <CartItemsTable items={items} onQuantityChange={handleQuantityChange} onRemove={handleRemove} onClear={() => setItems([])} />
          <OrderSummary
            subtotal={subtotal}
            shippingFee={shippingFee}
            total={total}
            voucher={voucher}
            setVoucher={setVoucher}
            invalidVoucher={invalidVoucher}
            hasOutOfStock={hasOutOfStock}
          />
        </div>
      ) : (
        <EmptyCart />
      )}
    </MemberLayout>
  );
}
