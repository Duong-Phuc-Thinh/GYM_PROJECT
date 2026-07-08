import { useMemo, useState } from "react";
import { Link } from "react-router";
import { Icon, Sidebar, Topbar } from "./AdminPage";

export const products = [
  {
    sku: "WP-G-001",
    name: "Whey Protein Gold Isolate 2kg",
    variant: "Hương Vani",
    category: "Thực phẩm BS",
    categoryKey: "supplement",
    price: 1850000,
    stock: 45,
    capacity: 100,
    visibility: "active",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA5zVk6omi-u_LKB_qNCiPlKoNtb1nvBL3scPz3JtVHrf9zGmv1nMaejKFIrK3MsNerB7S2K_qx8wBF2Djp7GefXgLg2dtpYkONCf6Vtotanqz8JVjAXi-6ALpFLODw1IEbFg7y4Lxo5Pa2QYqQ4W_yr6px4Re7ZfbUOULLLFtllaj4kPc5dz_n2nwEE2V6tz3khNppWPG9Z0oG7sFjJImBL7RU4YAHQJB0DYhJD3_Z1868XeqO5hOoCg",
  },
  {
    sku: "ACC-LS-012",
    name: "Dây kéo lưng Leather Pro",
    variant: "Size L - Đen",
    category: "Phụ kiện",
    categoryKey: "accessory",
    price: 320000,
    stock: 8,
    capacity: 50,
    visibility: "active",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAId_a4JYyck0SCghItLFZZ9uc1gMfuSdGERg2RM1QRDQ6-KWE_sXqVN_a6IiPRfoSVaTwastBz0zaVfoITOFuezarQhscK4b_FGdcKY3e2gVJAcWU4AJRtBMUooUp5DF4bODHok6KEnMP4GVLxFoKJbtcg9p5PRcO6G8M5zVFwk-0L_BeprdMXK9ME0gpna26kPLvYWkgK_I6nlf0OE2sy0ZV2971oRz0lQq31t1jLGNDfKfG-dsl_2Q",
  },
  {
    sku: "BTL-SS-005",
    name: "Bình Shaker Inox Pro 700ml",
    variant: "Xanh rêu",
    category: "Phụ kiện",
    categoryKey: "accessory",
    price: 450000,
    stock: 0,
    capacity: 20,
    visibility: "paused",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAu3pMuv5LBpzMSF-_BlUr4GX0uYUo1Sa2c0vJcfoWuxAqh9lCYPhwV8fQ3PXIot5ltPcAsRJDq23drrzuWDb5uSmZRRxf1GcxBdCXnNQyC_PjWIS-ePv1UlBJg53guBxW8g238GVL5WxdJvP5efxE1R3gNV-5DNBCtSIPYMXyV0aaoe5giY4MmqFe3GV9W65p3EtugUty_TJiKR2bQFUrSD55bEVPE7B-O3LL_yaEC0PtxL39yE5IoYQ",
  },
  {
    sku: "APP-TS-088",
    name: "Áo tập Pro-Fit Tech",
    variant: "Charcoal - Size M",
    category: "Trang phục",
    categoryKey: "apparel",
    price: 285000,
    stock: 120,
    capacity: 200,
    visibility: "active",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBgiTQiHFR5YQplLA2BzGatUS2U7KesrRVLzJFMQqEeB5_hUClMM4bbQQ-rolP938zZPBjRmGMYD4NZL-y2AxFSvgtSva4TqoLeRy-Qxi5ZBR283rpk8GnFiy0YpFE7GNxxckfEJPrwpzGDxBkGvYPX2O1Ij3So0KEYOjquIdncyV7A4DwENMtp7aw2okdQZnO3lQK8eCF74SIC8AhrrPiMM6526-04k8Z71q3_fJQsaGxh551-Hk-q9w",
  },
];

const stockFilterOptions = [
  ["all", "Trạng thái kho"],
  ["in_stock", "Còn hàng"],
  ["low_stock", "Sắp hết hàng"],
  ["out_stock", "Hết hàng"],
];

function formatCurrency(value) {
  return value.toLocaleString("vi-VN");
}

function getStockState(product) {
  if (product.stock <= 0) {
    return {
      key: "out_stock",
      label: "Hết hàng",
      textClassName: "text-red-600",
      barClassName: "bg-red-500",
      rowClassName: "bg-red-50/40",
    };
  }

  if (product.stock < 10) {
    return {
      key: "low_stock",
      label: "Sắp hết",
      textClassName: "text-orange-700",
      barClassName: "bg-orange-500",
      rowClassName: "",
    };
  }

  return {
    key: "in_stock",
    label: "Còn hàng",
    textClassName: "text-brand-700",
    barClassName: "bg-brand-700",
    rowClassName: "",
  };
}

function AlertCards() {
  return (
    <section className="mb-5 grid gap-4 md:grid-cols-2">
      <article className="flex items-center gap-4 rounded-2xl border border-red-100 bg-red-50 p-4 text-red-900">
        <span className="grid size-12 shrink-0 place-items-center rounded-full bg-red-600 text-white">
          <Icon name="box" className="size-6" />
        </span>
        <div>
          <h2 className="text-sm font-bold">Cảnh báo: Hết hàng</h2>
          <p className="mt-1 text-xs leading-5 text-red-700">Có 3 sản phẩm đã hết kho. Cần nhập hàng ngay để phục vụ khách hàng.</p>
        </div>
      </article>

      <article className="flex items-center gap-4 rounded-2xl border border-orange-100 bg-orange-50 p-4 text-orange-950">
        <span className="grid size-12 shrink-0 place-items-center rounded-full bg-orange-700 text-white">
          <Icon name="warning" className="size-6" />
        </span>
        <div>
          <h2 className="text-sm font-bold">Sắp hết hàng</h2>
          <p className="mt-1 text-xs leading-5 text-orange-800">8 sản phẩm đang ở mức tồn kho thấp (&lt; 10 sản phẩm). Vui lòng kiểm tra.</p>
        </div>
      </article>
    </section>
  );
}

function StatsGrid() {
  const stats = [
    { label: "Tổng sản phẩm", value: "128", note: "+12% tháng này", icon: "trend", tone: "brand" },
    { label: "Hết hàng", value: "03", note: "Cần nhập kho gấp", icon: "warning", tone: "red" },
    { label: "Doanh thu tháng", value: "45.2M", note: "VNĐ", icon: "payment", tone: "slate" },
    { label: "Bán chạy nhất", value: "Whey Protein Gold", note: "84 đơn hàng / tháng", icon: "cart", tone: "brand" },
  ];

  const toneClassNames = {
    brand: "border-brand-100 bg-brand-50 text-brand-800",
    red: "border-red-100 bg-red-50 text-red-700",
    slate: "border-slate-200 bg-white text-slate-900",
  };

  return (
    <section className="mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => (
        <article key={item.label} className={`rounded-2xl border p-4 shadow-sm ${toneClassNames[item.tone]}`}>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.12em] opacity-70">{item.label}</p>
              <h3 className="mt-2 truncate text-2xl font-extrabold tracking-[-0.04em]">{item.value}</h3>
              <p className="mt-1 text-[11px] opacity-70">{item.note}</p>
            </div>
            <span className="grid size-10 place-items-center rounded-xl bg-white/75">
              <Icon name={item.icon} className="size-5" />
            </span>
          </div>
        </article>
      ))}
    </section>
  );
}

function Filters({ filters, setFilters }) {
  function updateField(event) {
    setFilters((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function clearFilters() {
    setFilters({
      query: "",
      category: "all",
      stock: "all",
      visibility: "all",
    });
  }

  return (
    <section className="mb-5 flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
      <div className="flex flex-1 flex-wrap items-center gap-3">
        <div className="relative min-w-[260px] flex-1 xl:max-w-[360px]">
          <Icon name="search" className="pointer-events-none absolute left-3.5 top-1/2 size-[18px] -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            name="query"
            value={filters.query}
            onChange={updateField}
            placeholder="Tìm kiếm SKU, tên sản phẩm..."
            className="h-10 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-xs outline-none transition placeholder:text-slate-400 focus:border-brand-600 focus:ring-3 focus:ring-brand-600/10"
          />
        </div>

        <select name="category" value={filters.category} onChange={updateField} className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-600 outline-none focus:border-brand-600 focus:ring-3 focus:ring-brand-600/10">
          <option value="all">Tất cả danh mục</option>
          <option value="supplement">Thực phẩm bổ sung</option>
          <option value="equipment">Dụng cụ tập</option>
          <option value="apparel">Trang phục</option>
          <option value="accessory">Phụ kiện</option>
        </select>

        <select name="stock" value={filters.stock} onChange={updateField} className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-600 outline-none focus:border-brand-600 focus:ring-3 focus:ring-brand-600/10">
          {stockFilterOptions.map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>

        <select name="visibility" value={filters.visibility} onChange={updateField} className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-600 outline-none focus:border-brand-600 focus:ring-3 focus:ring-brand-600/10">
          <option value="all">Trạng thái hiển thị</option>
          <option value="active">Đang hoạt động</option>
          <option value="paused">Ngừng kinh doanh</option>
        </select>

        <button type="button" onClick={clearFilters} className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-xs font-bold text-slate-500 transition hover:bg-slate-50">
          <Icon name="filter" className="size-4" />
          Xóa lọc
        </button>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row">
        <Link to="/admin/products/inventory-log" className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-xs font-bold text-slate-700 no-underline transition hover:bg-slate-50">
          <Icon name="warehouse" className="size-4" />
          Nhật ký kho
        </Link>
        <Link to="/admin/products/new" className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-brand-800 px-5 text-xs font-bold text-white no-underline shadow-[0_8px_24px_rgb(7_81_41/18%)] transition hover:bg-brand-900">
          <Icon name="plus" className="size-4" />
          Thêm sản phẩm mới
        </Link>
      </div>
    </section>
  );
}

function ProductTable({ rows }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1060px] text-left">
          <thead className="border-b border-slate-100 bg-slate-50">
            <tr className="text-[10px] uppercase tracking-[0.12em] text-slate-400">
              <th className="px-5 py-4 font-bold">Ảnh</th>
              <th className="px-4 py-4 font-bold">SKU</th>
              <th className="px-4 py-4 font-bold">Tên sản phẩm</th>
              <th className="px-4 py-4 font-bold">Danh mục</th>
              <th className="px-4 py-4 text-right font-bold">Giá bán (VNĐ)</th>
              <th className="px-4 py-4 font-bold">Kho</th>
              <th className="px-4 py-4 font-bold">Trạng thái</th>
              <th className="px-5 py-4 text-center font-bold">Thao tác</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {rows.map((product) => {
              const stockState = getStockState(product);
              const stockPercent = Math.min(100, Math.round((product.stock / product.capacity) * 100));
              const active = product.visibility === "active";

              return (
                <tr key={product.sku} className={`group text-xs transition hover:bg-slate-50 ${stockState.rowClassName}`}>
                  <td className="px-5 py-4">
                    <div className="size-12 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                      <img src={product.image} alt={product.name} className="size-full object-cover" />
                    </div>
                  </td>
                  <td className="px-4 py-4 font-semibold text-slate-400">{product.sku}</td>
                  <td className="px-4 py-4">
                    <strong className="block text-sm text-slate-900 transition group-hover:text-brand-700">{product.name}</strong>
                    <span className="mt-1 block text-[11px] text-slate-400">{product.variant}</span>
                  </td>
                  <td className="px-4 py-4">
                    <span className="rounded-full bg-brand-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-brand-700">{product.category}</span>
                  </td>
                  <td className="px-4 py-4 text-right text-sm font-bold text-slate-900">{formatCurrency(product.price)}</td>
                  <td className="px-4 py-4">
                    <div className="w-28">
                      <div className="mb-1 flex items-center justify-between gap-2 text-[10px] font-bold">
                        <span className="text-slate-500">{product.stock}/{product.capacity}</span>
                        <span className={stockState.textClassName}>{stockState.label}</span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                        <div className={`h-full rounded-full ${stockState.barClassName}`} style={{ width: `${stockPercent}%` }} />
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span className={`inline-flex items-center gap-2 text-xs font-bold ${active ? "text-brand-700" : "text-red-600"}`}>
                      <span className={`size-2 rounded-full ${active ? "bg-brand-700" : "bg-red-500"}`} />
                      {active ? "Đang hoạt động" : "Tạm ngưng"}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-center gap-1">
                      <Link to={`/admin/products/${encodeURIComponent(product.sku)}/edit`} className="grid size-9 place-items-center rounded-xl text-slate-400 no-underline transition hover:bg-sky-50 hover:text-sky-700" aria-label={`Sửa ${product.name}`}>
                        <Icon name="edit" className="size-4" />
                      </Link>
                      <button type="button" className="grid size-9 place-items-center rounded-xl text-slate-400 transition hover:bg-red-50 hover:text-red-600" aria-label={`Xóa ${product.name}`}>
                        <Icon name="trash" className="size-4" />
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
        <span>Hiển thị 1-{rows.length} trên tổng số 128 sản phẩm</span>
        <div className="flex items-center gap-2">
          {["‹", "1", "2", "3", "›"].map((item) => (
            <button key={item} type="button" className={`grid size-9 place-items-center rounded-xl border text-xs font-bold transition ${item === "1" ? "border-brand-800 bg-brand-800 text-white" : "border-slate-200 bg-white text-slate-500 hover:bg-slate-100"}`}>
              {item}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function AdminProductsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [filters, setFilters] = useState({
    query: "",
    category: "all",
    stock: "all",
    visibility: "all",
  });

  const filteredProducts = useMemo(() => {
    const normalizedQuery = filters.query.trim().toLowerCase();

    return products.filter((product) => {
      const stockState = getStockState(product);
      const matchQuery =
        !normalizedQuery ||
        product.sku.toLowerCase().includes(normalizedQuery) ||
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.variant.toLowerCase().includes(normalizedQuery);
      const matchCategory = filters.category === "all" || product.categoryKey === filters.category;
      const matchStock = filters.stock === "all" || stockState.key === filters.stock;
      const matchVisibility = filters.visibility === "all" || product.visibility === filters.visibility;

      return matchQuery && matchCategory && matchStock && matchVisibility;
    });
  }, [filters]);

  return (
    <div className="min-h-screen bg-[#f6f8f6] text-slate-900">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} activeSection="products" />

      <div className="flex min-h-screen flex-col lg:ml-[272px]">
        <Topbar onMenuOpen={() => setSidebarOpen(true)} />

        <main className="flex-1 p-4 sm:p-6 xl:p-8">
          <div className="mx-auto max-w-[1500px]">
            <div className="mb-6 flex flex-col justify-between gap-4 xl:flex-row xl:items-end">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-brand-700">Quản lý cửa hàng</p>
                <h1 className="mt-1 text-2xl font-bold tracking-[-0.04em] text-slate-900 sm:text-3xl">Quản lý sản phẩm</h1>
                <p className="mt-2 text-xs leading-5 text-slate-500 sm:text-sm">
                  Theo dõi SKU, giá bán, tồn kho và trạng thái hiển thị sản phẩm trong cửa hàng hội viên.
                </p>
              </div>
            </div>

            <AlertCards />
            <Filters filters={filters} setFilters={setFilters} />
            <StatsGrid />
            <ProductTable rows={filteredProducts} />
          </div>
        </main>

        <footer className="flex flex-col items-center justify-between gap-2 border-t border-slate-200 bg-white px-6 py-4 text-[10px] text-slate-400 sm:flex-row">
          <p>© 2026 GYM PRO Vietnam · Quản lý sản phẩm bản UI mock</p>
          <div className="flex gap-5">
            <a href="#">Điều khoản</a>
            <a href="#">Hỗ trợ</a>
          </div>
        </footer>
      </div>
    </div>
  );
}
