import { useMemo, useState } from "react";
import { Icon, Sidebar, Topbar } from "./AdminPage";

const orders = [
  {
    id: "#GP-123456",
    customer: "Nguyễn Minh Anh",
    initials: "MA",
    phone: "090 1234 567",
    address: "123 Đường Lê Lợi, Phường Bến Thành, Quận 1, TP. Hồ Chí Minh",
    date: "24/05/2024 14:30",
    total: 1450000,
    payment: "Thẻ tín dụng",
    status: "pending",
    statusLabel: "Chờ xác nhận",
    note: "Giao hàng trong giờ hành chính, gọi trước khi giao 15 phút. Cảm ơn shop!",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuD921gLOHhhqrsEtD3JisVvkEe6Eb2rKxo9nHhUfc7PGk7zfhIzKBGECdECMRSMH5dE-uuzepKCXZetcC8JN_OX714HktB_KRjLx6_Bw9lRMTbXGarSKu9jdY3twJL1LPSCDTiPdnxkqiumbMFv2hWl92_5i9fNLcQI6bHXrBCySs8Ne4eq4YeiXR8FsKbI5cwAK6jh8EMOAqbVUx-7zmYOkBVC_PZtWpIjTBHu2fZZNCh8s0shosWzAQ",
    items: [
      {
        name: "Whey Protein Isolate - 2kg",
        quantity: 1,
        price: 1200000,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB3Xer9mpslQJ6CKAIys3j5ENPnZav4tGrpO58NipCWXhZrh8QYrYZWnZPpiF-48ocLWy46ScAQvMNQG_thArlVvHy_p2Tj2mxpYwZMgyo-tzPQKtSv8tYsHOd7VUUg7PRYbg0LrUFMIIgALiG4VkF2ydxxPsEGSUTMUJK83ogOGOlZlOEmubFLFhnRiSN_T1ZDnYn1rLo_vgCjAT4W17bAILljZBhf5h7-AV_AP2rRQPwLoV7y_GA1qQ",
      },
      {
        name: "Shaker Pro Series - 700ml",
        quantity: 1,
        price: 250000,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA9f3ns4WkAXbypmpDs7OSh7OTqpFbLAwAAPFCfQxblyJg8iRDIxftWVpT_wWVgRRPqu-xjAsHq_A8eUUzzXAYIvU-ZgQI91E_e1l-KYoXN6g9w_v4VaHooPhU4fwia8sYg1V2gC4xv4kPcGZFSs6cFIywFPmHu5vt8rkNmGWobse1C-OXVeI6zt2SHha3NlHdejSkwv1yC5OeMukM1tjnSP6Gll6W40nuUokQfxGWqySx6typDaISetw",
      },
    ],
  },
  {
    id: "#GP-123457",
    customer: "Trần Hoàng Long",
    initials: "HL",
    phone: "091 8888 245",
    address: "28 Nguyễn Trãi, Phường 7, Quận 5, TP. Hồ Chí Minh",
    date: "24/05/2024 12:15",
    total: 890000,
    payment: "COD",
    status: "shipping",
    statusLabel: "Đang giao",
    note: "Giao buổi chiều sau 16:00.",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAPt-ldQ_NkF2Ly43manQLsf2CtUS7yb5GPrdNEr2TbnRiWFXtL2vvG2xM7mtm0EzECEe19PgybE7zrdAPkWI0zYD1Tm1nw4dNiLxnJ6O9op8Lrt2PhLlYNwtNYFOa6sm9xzOYcpcaA7Q3uQioQWRy-okQYizv46cuxWeT5QH_4n_KkXKbDrX0r7YVOOVlJySSrKCtGupCaOTTdsXFki_KhA1w0bF9BhAEVjKRmaNSC9TONH1JQ9SqI6w",
    items: [
      { name: "Găng tay tập Gym Pro-Fit", quantity: 2, price: 320000 },
      { name: "Dây kéo lưng Leather Pro", quantity: 1, price: 250000 },
    ],
  },
  {
    id: "#GP-123458",
    customer: "Phạm Thanh Thảo",
    initials: "PT",
    phone: "093 4567 891",
    address: "74 Lý Thường Kiệt, Quận Tân Bình, TP. Hồ Chí Minh",
    date: "23/05/2024 18:45",
    total: 2100000,
    payment: "Chuyển khoản",
    status: "completed",
    statusLabel: "Hoàn thành",
    note: "Không có ghi chú.",
    items: [
      { name: "Whey Protein Gold Isolate 2kg", quantity: 1, price: 1850000 },
      { name: "Bình Shaker Inox Pro 700ml", quantity: 1, price: 250000 },
    ],
  },
  {
    id: "#GP-123459",
    customer: "Lê Quốc Bảo",
    initials: "QB",
    phone: "098 9000 123",
    address: "12 Võ Văn Tần, Quận 3, TP. Hồ Chí Minh",
    date: "23/05/2024 11:10",
    total: 650000,
    payment: "Ví điện tử",
    status: "confirmed",
    statusLabel: "Đã xác nhận",
    note: "Đóng gói kỹ giúp khách.",
    items: [
      { name: "Áo tập Pro-Fit Tech", quantity: 2, price: 570000 },
      { name: "Khăn tập microfiber", quantity: 1, price: 80000 },
    ],
  },
  {
    id: "#GP-123460",
    customer: "Đỗ Minh Khang",
    initials: "MK",
    phone: "097 2222 789",
    address: "91 Phạm Văn Đồng, TP. Thủ Đức, TP. Hồ Chí Minh",
    date: "22/05/2024 20:05",
    total: 1250000,
    payment: "COD",
    status: "preparing",
    statusLabel: "Đang chuẩn bị",
    note: "Khách cần giao trước cuối tuần.",
    items: [
      { name: "Pre-workout C4 Original", quantity: 1, price: 850000 },
      { name: "Thanh năng lượng Quest Bar", quantity: 4, price: 400000 },
    ],
  },
];

const tabs = [
  { key: "all", label: "Tất cả", count: 124 },
  { key: "pending", label: "Chờ xác nhận", count: 12 },
  { key: "confirmed", label: "Đã xác nhận", count: 8 },
  { key: "preparing", label: "Đang chuẩn bị", count: 15 },
  { key: "shipping", label: "Đang giao", count: 22 },
  { key: "completed", label: "Hoàn thành", count: 62 },
  { key: "canceled", label: "Đã hủy", count: 5 },
];

const statusToneClassNames = {
  pending: "bg-orange-100 text-orange-700",
  confirmed: "bg-sky-100 text-sky-700",
  preparing: "bg-amber-100 text-amber-700",
  shipping: "bg-blue-100 text-blue-700",
  completed: "bg-green-100 text-green-700",
  canceled: "bg-red-100 text-red-700",
};

const timelineSteps = [
  { key: "placed", label: "Đã đặt" },
  { key: "confirmed", label: "Xác nhận" },
  { key: "shipping", label: "Đang giao" },
  { key: "completed", label: "Hoàn thành" },
];

const statusProgress = {
  pending: 1,
  confirmed: 2,
  preparing: 2,
  shipping: 3,
  completed: 4,
  canceled: 1,
};

function formatCurrency(value) {
  return `${value.toLocaleString("vi-VN")} VNĐ`;
}

function CustomerAvatar({ order, size = "size-9" }) {
  if (order.avatar) {
    return <img src={order.avatar} alt={order.customer} className={`${size} rounded-full object-cover`} />;
  }

  return (
    <span className={`${size} grid place-items-center rounded-full bg-brand-100 text-[10px] font-extrabold text-brand-800`}>
      {order.initials}
    </span>
  );
}

function OrderTabs({ activeTab, setActiveTab }) {
  return (
    <div className="mb-5 overflow-x-auto border-b border-slate-200">
      <div className="flex min-w-max">
        {tabs.map((tab) => {
          const active = tab.key === activeTab;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`border-b-2 px-5 py-3 text-xs font-extrabold transition ${active ? "border-brand-800 text-brand-800" : "border-transparent text-slate-500 hover:text-brand-700"}`}
            >
              {tab.label} ({tab.count})
            </button>
          );
        })}
      </div>
    </div>
  );
}

function OrdersTable({ rows, onView, onCancel }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1040px] text-left">
          <thead className="border-b border-slate-100 bg-slate-50">
            <tr className="text-[10px] uppercase tracking-[0.12em] text-slate-400">
              <th className="px-5 py-4 font-bold">Mã đơn</th>
              <th className="px-4 py-4 font-bold">Khách hàng</th>
              <th className="px-4 py-4 font-bold">Ngày đặt</th>
              <th className="px-4 py-4 text-right font-bold">Tổng tiền</th>
              <th className="px-4 py-4 font-bold">Thanh toán</th>
              <th className="px-4 py-4 font-bold">Trạng thái</th>
              <th className="px-5 py-4 text-center font-bold">Thao tác</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {rows.map((order) => {
              const canCancel = order.status !== "completed" && order.status !== "canceled";

              return (
                <tr key={order.id} className="group text-xs transition hover:bg-slate-50">
                  <td className="px-5 py-4 text-sm font-extrabold text-brand-700">{order.id}</td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <CustomerAvatar order={order} />
                      <div>
                        <p className="text-sm font-bold text-slate-900">{order.customer}</p>
                        <p className="mt-0.5 text-[11px] text-slate-400">{order.phone}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 font-semibold text-slate-500">{order.date}</td>
                  <td className="px-4 py-4 text-right text-sm font-extrabold text-slate-900">{formatCurrency(order.total)}</td>
                  <td className="px-4 py-4 font-semibold text-slate-600">{order.payment}</td>
                  <td className="px-4 py-4">
                    <span className={`inline-flex rounded-full px-3 py-1.5 text-[11px] font-bold ${statusToneClassNames[order.status]}`}>
                      {order.statusLabel}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-center gap-1">
                      <button
                        type="button"
                        onClick={() => onView(order)}
                        className="grid size-9 place-items-center rounded-xl text-brand-700 transition hover:bg-brand-50"
                        aria-label={`Xem ${order.id}`}
                      >
                        <Icon name="view" className="size-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => canCancel && onCancel(order)}
                        disabled={!canCancel}
                        className={`grid size-9 place-items-center rounded-xl transition ${canCancel ? "text-red-500 hover:bg-red-50" : "cursor-not-allowed text-slate-200"}`}
                        aria-label={`Hủy ${order.id}`}
                      >
                        <Icon name="close" className="size-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col items-start justify-between gap-3 border-t border-slate-100 bg-slate-50 px-5 py-4 text-xs text-slate-500 sm:flex-row sm:items-center">
        <span>Hiển thị 1-{rows.length} của 124 đơn hàng</span>
        <div className="flex items-center gap-2">
          {["chevronLeft", "1", "2", "3", "chevronRight"].map((item) => (
            <button
              key={item}
              type="button"
              className={`grid size-9 place-items-center rounded-xl border text-xs font-bold transition ${item === "1" ? "border-brand-800 bg-brand-800 text-white" : "border-slate-200 bg-white text-slate-500 hover:bg-slate-100"}`}
              disabled={item === "chevronLeft"}
            >
              {item === "chevronLeft" || item === "chevronRight" ? <Icon name={item} className="size-4" /> : item}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function OrderTimeline({ order }) {
  const progress = statusProgress[order.status] || 1;

  return (
    <section>
      <h4 className="mb-4 text-[10px] font-extrabold uppercase tracking-[0.16em] text-slate-400">Trạng thái xử lý</h4>
      <div className="relative flex justify-between gap-2">
        <div className="absolute left-4 right-4 top-4 h-0.5 bg-slate-200" />
        {timelineSteps.map((step, index) => {
          const active = index + 1 <= progress;
          const current = index + 1 === progress && order.status !== "completed";
          return (
            <div key={step.key} className="relative z-10 flex flex-1 flex-col items-center gap-2 text-center">
              <span className={`grid size-8 place-items-center rounded-full ring-4 ring-white ${active ? "bg-brand-800 text-white" : "bg-slate-200 text-slate-400"}`}>
                <Icon name={active ? "success" : "dots"} className="size-4" />
              </span>
              <span className={`text-[11px] font-bold ${current ? "text-brand-700" : active ? "text-slate-800" : "text-slate-400"}`}>{step.label}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function OrderDetailDrawer({ order, onClose, onCancel }) {
  const subtotal = order?.items.reduce((sum, item) => sum + item.price, 0) || 0;

  return (
    <>
      <button
        type="button"
        aria-label="Đóng chi tiết đơn hàng"
        onClick={onClose}
        className={`fixed inset-0 z-[60] bg-slate-950/40 backdrop-blur-sm transition ${order ? "visible opacity-100" : "invisible opacity-0"}`}
      />

      <aside className={`fixed inset-y-0 right-0 z-[70] flex w-full max-w-[520px] flex-col bg-white shadow-2xl transition-transform duration-300 ${order ? "translate-x-0" : "translate-x-full"}`}>
        {order ? (
          <>
            <header className="flex items-center justify-between border-b border-slate-200 bg-white p-5">
              <div>
                <h3 className="text-lg font-extrabold text-slate-900">Chi tiết đơn hàng</h3>
                <p className="mt-1 text-sm font-extrabold text-brand-700">{order.id}</p>
              </div>
              <button type="button" onClick={onClose} className="grid size-10 place-items-center rounded-full text-slate-500 transition hover:bg-slate-100">
                <Icon name="close" className="size-5" />
              </button>
            </header>

            <div className="admin-scrollbar flex-1 space-y-6 overflow-y-auto p-5">
              <OrderTimeline order={order} />

              <section className="rounded-2xl bg-slate-50 p-4">
                <h4 className="mb-3 text-[10px] font-extrabold uppercase tracking-[0.16em] text-slate-400">Thông tin khách hàng</h4>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-[11px] font-semibold text-slate-400">Họ và tên</p>
                    <p className="mt-1 text-sm font-bold text-slate-900">{order.customer}</p>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-slate-400">Số điện thoại</p>
                    <p className="mt-1 text-sm font-bold text-slate-900">{order.phone}</p>
                  </div>
                  <div className="sm:col-span-2">
                    <p className="text-[11px] font-semibold text-slate-400">Địa chỉ giao hàng</p>
                    <p className="mt-1 text-sm leading-6 text-slate-700">{order.address}</p>
                  </div>
                </div>
              </section>

              <section>
                <h4 className="mb-3 text-[10px] font-extrabold uppercase tracking-[0.16em] text-slate-400">Sản phẩm ({order.items.length})</h4>
                <div className="space-y-3">
                  {order.items.map((item) => (
                    <article key={item.name} className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3">
                      {item.image ? (
                        <img src={item.image} alt={item.name} className="size-16 rounded-xl object-cover" />
                      ) : (
                        <span className="grid size-16 place-items-center rounded-xl bg-brand-50 text-brand-700">
                          <Icon name="box" className="size-6" />
                        </span>
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-slate-900">{item.name}</p>
                        <p className="mt-1 text-xs text-slate-400">Số lượng: {item.quantity}</p>
                      </div>
                      <p className="text-sm font-extrabold text-slate-900">{formatCurrency(item.price)}</p>
                    </article>
                  ))}
                </div>
              </section>

              <section>
                <h4 className="mb-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-slate-400">Ghi chú từ khách hàng</h4>
                <p className="rounded-2xl bg-slate-50 p-4 text-sm italic leading-6 text-slate-600">"{order.note}"</p>
              </section>

              <section className="space-y-2 border-t border-slate-200 pt-5 text-sm">
                <div className="flex justify-between text-slate-500">
                  <span>Tạm tính</span>
                  <span className="font-semibold text-slate-700">{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Phí vận chuyển</span>
                  <span className="font-semibold text-slate-700">0 VNĐ</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Giảm giá</span>
                  <span className="font-semibold text-red-500">- 0 VNĐ</span>
                </div>
                <div className="mt-3 flex justify-between border-t border-slate-200 pt-3 text-base font-extrabold">
                  <span>Tổng thanh toán</span>
                  <span className="text-brand-700">{formatCurrency(order.total)}</span>
                </div>
              </section>
            </div>

            <footer className="grid grid-cols-2 gap-3 border-t border-slate-200 bg-white p-5">
              <button
                type="button"
                onClick={() => onCancel(order)}
                disabled={order.status === "completed" || order.status === "canceled"}
                className="h-11 rounded-xl border border-red-200 text-xs font-bold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:border-slate-200 disabled:text-slate-300"
              >
                Hủy đơn hàng
              </button>
              <button type="button" className="h-11 rounded-xl bg-brand-800 text-xs font-bold text-white transition hover:bg-brand-900">
                Xác nhận đơn hàng
              </button>
            </footer>
          </>
        ) : null}
      </aside>
    </>
  );
}

function CancelOrderModal({ order, onClose }) {
  return (
    <div className={`fixed inset-0 z-[100] grid place-items-center bg-slate-950/50 p-4 backdrop-blur-sm transition ${order ? "visible opacity-100" : "invisible opacity-0"}`}>
      <div className={`w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl transition ${order ? "scale-100" : "scale-95"}`}>
        <div className="mb-4 flex items-center gap-3 text-red-600">
          <span className="grid size-11 place-items-center rounded-2xl bg-red-50">
            <Icon name="warning" className="size-6" />
          </span>
          <h3 className="text-xl font-extrabold tracking-[-0.03em]">Xác nhận hủy đơn</h3>
        </div>
        <p className="text-sm leading-6 text-slate-600">
          Bạn có chắc chắn muốn hủy đơn hàng <span className="font-extrabold text-brand-700">{order?.id}</span>? Hành động này chỉ là mock UI trong giai đoạn giao diện.
        </p>

        <div className="mt-5 space-y-3">
          <label className="block text-[11px] font-bold text-slate-500">Lý do hủy đơn *</label>
          <select className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm outline-none focus:border-brand-600 focus:ring-3 focus:ring-brand-600/10">
            <option>Chọn lý do...</option>
            <option>Khách hàng yêu cầu hủy</option>
            <option>Hết hàng trong kho</option>
            <option>Sai lệch thông tin thanh toán</option>
            <option>Khách hàng không phản hồi</option>
          </select>
          <textarea className="h-24 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-brand-600 focus:ring-3 focus:ring-brand-600/10" placeholder="Nhập chi tiết lý do (không bắt buộc)" />
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <button type="button" onClick={onClose} className="h-11 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 transition hover:bg-slate-50">
            Quay lại
          </button>
          <button type="button" onClick={onClose} className="h-11 rounded-xl bg-red-600 text-xs font-bold text-white transition hover:bg-red-700">
            Xác nhận hủy
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AdminOrdersPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("all");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [cancelOrder, setCancelOrder] = useState(null);

  const filteredOrders = useMemo(() => {
    if (activeTab === "all") return orders;
    return orders.filter((order) => order.status === activeTab);
  }, [activeTab]);

  function openCancelModal(order) {
    setCancelOrder(order);
  }

  return (
    <div className="min-h-screen bg-[#f6f8f6] text-slate-900">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} activeSection="orders" />

      <div className="flex min-h-screen flex-col lg:ml-[272px]">
        <Topbar onMenuOpen={() => setSidebarOpen(true)} />

        <main className="flex-1 p-4 sm:p-6 xl:p-8">
          <div className="mx-auto max-w-[1500px]">
            <div className="mb-6 flex flex-col justify-between gap-4 xl:flex-row xl:items-end">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-brand-700">Quản lý cửa hàng</p>
                <h1 className="mt-1 text-2xl font-bold tracking-[-0.04em] text-slate-900 sm:text-3xl">Quản lý đơn hàng</h1>
                <p className="mt-2 text-xs leading-5 text-slate-500 sm:text-sm">
                  Theo dõi và xử lý đơn đặt hàng từ hệ thống GYM PRO.
                </p>
              </div>

              <div className="flex flex-col gap-2 sm:flex-row">
                <div className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-xs font-bold text-slate-600">
                  <Icon name="calendar" className="size-4" />
                  01/05/2024 - 31/05/2024
                </div>
                <button type="button" className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-brand-800 px-5 text-xs font-bold text-white shadow-[0_8px_24px_rgb(7_81_41/18%)] transition hover:bg-brand-900">
                  <Icon name="download" className="size-4" />
                  Xuất báo cáo
                </button>
              </div>
            </div>

            <OrderTabs activeTab={activeTab} setActiveTab={setActiveTab} />
            <OrdersTable rows={filteredOrders} onView={setSelectedOrder} onCancel={openCancelModal} />
          </div>
        </main>

        <footer className="flex flex-col items-center justify-between gap-2 border-t border-slate-200 bg-white px-6 py-4 text-[10px] text-slate-400 sm:flex-row">
          <p>© 2026 GYM PRO Vietnam · Quản lý đơn hàng bản UI mock</p>
          <div className="flex gap-5">
            <a href="#">Điều khoản</a>
            <a href="#">Hỗ trợ</a>
          </div>
        </footer>
      </div>

      <OrderDetailDrawer order={selectedOrder} onClose={() => setSelectedOrder(null)} onCancel={openCancelModal} />
      <CancelOrderModal order={cancelOrder} onClose={() => setCancelOrder(null)} />
    </div>
  );
}
