import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { Icon, Sidebar, Topbar } from "./AdminPage";
import { products } from "./AdminProductsPage";

const categoryOptions = [
  ["supplement", "Thực phẩm bổ sung"],
  ["accessory", "Phụ kiện tập luyện"],
  ["equipment", "Thiết bị Gym"],
  ["beverage", "Nước giải khát"],
  ["apparel", "Trang phục"],
];

const emptyProductForm = {
  productName: "",
  sku: "",
  category: "",
  description: "",
  basePrice: "",
  salePrice: "",
  initialStock: "",
  active: true,
};

function toFormState(product) {
  if (!product) return emptyProductForm;

  return {
    productName: product.name,
    sku: product.sku,
    category: product.categoryKey,
    description: `${product.variant}. Mô tả sản phẩm mẫu dùng để test giao diện quản lý sản phẩm của admin.`,
    basePrice: String(product.price),
    salePrice: String(Math.round(product.price * 0.92)),
    initialStock: String(product.stock),
    active: product.visibility === "active",
  };
}

function FormCard({ title, children }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <h2 className="mb-4 border-b border-slate-100 pb-3 text-sm font-extrabold text-slate-900">{title}</h2>
      {children}
    </section>
  );
}

function FieldLabel({ children, required = false }) {
  return (
    <label className="mb-1.5 block text-[11px] font-bold text-slate-500">
      {children}
      {required ? <span className="text-red-500"> *</span> : null}
    </label>
  );
}

function TextInput({ error, className = "", ...props }) {
  return (
    <input
      {...props}
      className={`h-11 w-full rounded-xl border bg-white px-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-brand-600 focus:ring-3 focus:ring-brand-600/10 ${error ? "border-red-300 bg-red-50" : "border-slate-200"} ${className}`}
    />
  );
}

function SelectInput(props) {
  return (
    <select
      {...props}
      className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 outline-none transition focus:border-brand-600 focus:ring-3 focus:ring-brand-600/10"
    />
  );
}

export default function AdminProductFormPage() {
  const navigate = useNavigate();
  const { productSku } = useParams();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [skuError, setSkuError] = useState("");
  const [showToast, setShowToast] = useState(false);

  const editingProduct = useMemo(() => {
    if (!productSku) return null;
    return products.find((product) => product.sku === decodeURIComponent(productSku));
  }, [productSku]);

  const isEditMode = Boolean(productSku);
  const [form, setForm] = useState(() => toFormState(editingProduct));
  const [previewImage, setPreviewImage] = useState(() => editingProduct?.image || "");

  function updateField(event) {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({ ...current, [name]: type === "checkbox" ? checked : value }));
    if (name === "sku") setSkuError("");
  }

  function handleImageChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setPreviewImage(URL.createObjectURL(file));
  }

  function validateSku(value) {
    const normalized = value.trim().toUpperCase();
    return /^[A-Z0-9]{2,8}(-[A-Z0-9]{1,8}){1,3}$/.test(normalized);
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!validateSku(form.sku)) {
      setSkuError("SKU nên viết hoa và phân tách bằng dấu gạch ngang, ví dụ PRO-WHEY-001.");
      return;
    }

    setShowToast(true);
    window.setTimeout(() => setShowToast(false), 2600);
  }

  const pageTitle = isEditMode ? "Sửa sản phẩm" : "Thêm sản phẩm mới";
  const submitLabel = isEditMode ? "Cập nhật sản phẩm" : "Lưu sản phẩm";

  return (
    <div className="min-h-screen bg-[#f6f8f6] text-slate-900">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} activeSection="products" />

      <div className="flex min-h-screen flex-col lg:ml-[272px]">
        <Topbar onMenuOpen={() => setSidebarOpen(true)} />

        <main className="flex-1 p-4 sm:p-6 xl:p-8">
          <div className="mx-auto max-w-5xl">
            <nav className="mb-5 flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
              <Link to="/admin/products" className="text-brand-700 no-underline transition hover:text-brand-900">Sản phẩm</Link>
              <span>/</span>
              <span>{pageTitle}</span>
            </nav>

            <header className="mb-6 flex flex-col justify-between gap-4 xl:flex-row xl:items-end">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-brand-700">Quản lý kho hàng</p>
                <h1 className="mt-1 text-2xl font-bold tracking-[-0.04em] text-slate-900 sm:text-3xl">{pageTitle}</h1>
                <p className="mt-2 text-xs leading-5 text-slate-500 sm:text-sm">
                  Điền thông tin sản phẩm, giá bán, tồn kho và trạng thái hiển thị trong cửa hàng hội viên.
                </p>
              </div>

              {isEditMode && !editingProduct ? (
                <span className="inline-flex rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs font-bold text-amber-800">
                  Sản phẩm mock không tồn tại, đang mở form trống để test giao diện.
                </span>
              ) : null}
            </header>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-12 gap-5">
                <div className="col-span-12 space-y-5 lg:col-span-8">
                  <FormCard title="Thông tin chung">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <FieldLabel required>Tên sản phẩm</FieldLabel>
                        <TextInput
                          name="productName"
                          value={form.productName}
                          onChange={updateField}
                          placeholder="Ví dụ: Whey Protein Isolate"
                          required
                        />
                      </div>

                      <div>
                        <FieldLabel required>SKU (Mã định danh)</FieldLabel>
                        <TextInput
                          name="sku"
                          value={form.sku}
                          onChange={updateField}
                          placeholder="PRO-WHEY-001"
                          required
                          error={skuError}
                          className="uppercase"
                        />
                        {skuError ? <p className="mt-1.5 text-[11px] font-semibold text-red-600">{skuError}</p> : null}
                      </div>
                    </div>

                    <div className="mt-4">
                      <FieldLabel required>Danh mục</FieldLabel>
                      <SelectInput name="category" value={form.category} onChange={updateField} required>
                        <option value="">Chọn danh mục</option>
                        {categoryOptions.map(([value, label]) => (
                          <option key={value} value={value}>{label}</option>
                        ))}
                      </SelectInput>
                    </div>

                    <div className="mt-4">
                      <FieldLabel>Mô tả chi tiết</FieldLabel>
                      <textarea
                        name="description"
                        value={form.description}
                        onChange={updateField}
                        rows={5}
                        placeholder="Nhập thông tin chi tiết về sản phẩm, thành phần, hướng dẫn sử dụng..."
                        className="w-full resize-none rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-brand-600 focus:ring-3 focus:ring-brand-600/10"
                      />
                    </div>
                  </FormCard>

                  <FormCard title="Giá & Tồn kho">
                    <div className="grid gap-4 md:grid-cols-3">
                      <div>
                        <FieldLabel required>Giá niêm yết</FieldLabel>
                        <div className="relative">
                          <TextInput
                            type="number"
                            name="basePrice"
                            value={form.basePrice}
                            onChange={updateField}
                            placeholder="0"
                            required
                            className="pr-12 text-right font-bold"
                          />
                          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[11px] font-bold text-slate-400">VNĐ</span>
                        </div>
                      </div>

                      <div>
                        <FieldLabel>Giá khuyến mãi</FieldLabel>
                        <div className="relative">
                          <TextInput
                            type="number"
                            name="salePrice"
                            value={form.salePrice}
                            onChange={updateField}
                            placeholder="0"
                            className="pr-12 text-right font-bold"
                          />
                          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[11px] font-bold text-slate-400">VNĐ</span>
                        </div>
                      </div>

                      <div>
                        <FieldLabel required>Số lượng ban đầu</FieldLabel>
                        <TextInput
                          type="number"
                          name="initialStock"
                          value={form.initialStock}
                          onChange={updateField}
                          placeholder="0"
                          required
                        />
                      </div>
                    </div>
                  </FormCard>
                </div>

                <div className="col-span-12 space-y-5 lg:col-span-4">
                  <FormCard title="Trạng thái">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-extrabold text-slate-900">Đang hoạt động</p>
                        <p className="mt-1 text-xs leading-5 text-slate-500">Sản phẩm sẽ hiển thị công khai trong cửa hàng hội viên.</p>
                      </div>
                      <label className="relative inline-flex cursor-pointer items-center">
                        <input type="checkbox" name="active" checked={form.active} onChange={updateField} className="peer sr-only" />
                        <span className="h-6 w-11 rounded-full bg-slate-300 transition peer-checked:bg-brand-800" />
                        <span className="absolute left-1 top-1 size-4 rounded-full bg-white transition peer-checked:translate-x-5" />
                      </label>
                    </div>
                  </FormCard>

                  <FormCard title="Hình ảnh sản phẩm">
                    <label className="group relative flex h-64 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 p-5 text-center transition hover:border-brand-200 hover:bg-brand-50/40">
                      {previewImage ? (
                        <img src={previewImage} alt="Xem trước sản phẩm" className="absolute inset-0 size-full object-cover" />
                      ) : null}
                      <span className={`relative z-10 grid size-14 place-items-center rounded-2xl bg-white text-slate-500 shadow-sm transition group-hover:text-brand-700 ${previewImage ? "bg-white/80" : ""}`}>
                        <Icon name="fileText" className="size-7" />
                      </span>
                      <span className={`relative z-10 mt-3 text-sm font-extrabold ${previewImage ? "rounded-full bg-white/85 px-4 py-2 text-slate-900" : "text-slate-800"}`}>
                        Nhấn để tải lên hoặc kéo thả
                      </span>
                      <span className={`relative z-10 mt-1 text-xs ${previewImage ? "rounded-full bg-white/75 px-3 py-1 text-slate-600" : "text-slate-400"}`}>
                        PNG, JPG tối đa 5MB
                      </span>
                      <input type="file" accept="image/*" onChange={handleImageChange} className="absolute inset-0 z-20 cursor-pointer opacity-0" />
                    </label>
                  </FormCard>

                  <aside className="rounded-2xl border-l-4 border-sky-400 bg-sky-50 p-5 text-sky-950">
                    <div className="flex gap-3">
                      <Icon name="help" className="mt-0.5 size-5 shrink-0" />
                      <div>
                        <p className="text-sm font-extrabold">Mẹo nhỏ</p>
                        <p className="mt-1 text-xs leading-5 text-sky-800">
                          Dùng SKU có cấu trúc thống nhất giúp tìm kiếm kho, kiểm kê và đối soát đơn hàng nhanh hơn khi dữ liệu tăng.
                        </p>
                      </div>
                    </div>
                  </aside>
                </div>
              </div>

              <div className="sticky bottom-4 z-30 flex flex-col justify-end gap-3 rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-[0_16px_40px_rgb(15_23_42/12%)] backdrop-blur sm:flex-row">
                <button
                  type="button"
                  onClick={() => navigate("/admin/products")}
                  className="inline-flex h-11 items-center justify-center rounded-xl border border-slate-200 bg-white px-6 text-xs font-bold text-slate-700 transition hover:bg-slate-50"
                >
                  Hủy bỏ
                </button>
                <button
                  type="submit"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-brand-800 px-6 text-xs font-bold text-white shadow-[0_8px_24px_rgb(7_81_41/18%)] transition hover:bg-brand-900"
                >
                  <Icon name="success" className="size-4" />
                  {submitLabel}
                </button>
              </div>
            </form>
          </div>
        </main>

        <footer className="flex flex-col items-center justify-between gap-2 border-t border-slate-200 bg-white px-6 py-4 text-[10px] text-slate-400 sm:flex-row">
          <p>© 2026 GYM PRO Vietnam · Form sản phẩm bản UI mock</p>
          <div className="flex gap-5">
            <a href="#">Điều khoản</a>
            <a href="#">Hỗ trợ</a>
          </div>
        </footer>
      </div>

      <div className={`fixed bottom-8 left-1/2 z-[80] -translate-x-1/2 transition-all duration-300 ${showToast ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0 pointer-events-none"}`}>
        <div className="flex items-center gap-3 rounded-full bg-brand-800 px-6 py-3 text-sm font-bold text-white shadow-2xl">
          <Icon name="success" className="size-5" />
          {isEditMode ? "Cập nhật sản phẩm thành công!" : "Tạo sản phẩm thành công!"}
        </div>
      </div>
    </div>
  );
}
