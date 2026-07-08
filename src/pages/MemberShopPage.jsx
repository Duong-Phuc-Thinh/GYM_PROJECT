import { useMemo, useState } from "react";
import { Link, Navigate } from "react-router";
import MemberLayout from "../components/MemberLayout";
import { ShoppingBagIcon, ShoppingCartIcon, StarIcon } from "../components/Icons";
import { getSession } from "../lib/auth";

const categories = ["Tất cả", "Whey Protein", "Quần áo tập", "Phụ kiện", "Bình nước", "Thiết bị", "Vitamin"];

const products = [
  {
    id: "whey-iso-hd",
    name: "ISO HD Whey Protein Isolate - 5Lbs Choco",
    category: "Whey Protein",
    price: 1450000,
    oldPrice: 1700000,
    rating: 4.8,
    status: "in_stock",
    badge: "-15%",
    badgeClassName: "bg-red-600 text-white",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCLjDlfGPyceXmUNdahVlkmhtlBCVbWXNpByVwq27kKwE4IVkHSBS7J_iVgVWMcj-Yr_k19nUVRKqih6gW-q0W6TnOUa5s1b5ft9Yj1wXKzST_sdEz16YSbWyVCmH7PujKzLicmXrd7HUz2w5348oWJBWdK1FtXK2TTqzEbTGdbYZfRnkdtc_KCboJT1rPSZ0FxYnGpeiH96jHxg4mJYZl3LQPlsH4vgRL1UXitrzFxHuoM0VFRe_YSAQ",
  },
  {
    id: "compression-shirt",
    name: "Áo thun Compression PRO-Fit 2.0 - Black",
    category: "Quần áo tập",
    price: 350000,
    rating: 4.9,
    status: "in_stock",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB7q7Sbk8dYru-vTCHXM-wbyb3LDbOdFa4-yqlnqeWBE29U7ZQyLxpG1H5F4MghCO648fcs_p2O4sWMRs3yma1cxq1GwATyLt4Dc2Ca4GsZXNS0lT0gK5AlUFFDcHQlbNVa7e-S4m4jLLHPrnTk0feJtiZiUddE4AkeijZNDbCbAFM99cT--F6tI1yTsCGcvZ73WZEtavY_Z15BOExnLhuWTjCKim2e3dBAwZWhMB4HLifP0tyF6nAAHw",
  },
  {
    id: "elite-shaker",
    name: "Bình lắc thép không gỉ Elite Shaker - 750ml",
    category: "Bình nước",
    price: 280000,
    rating: 4.5,
    status: "out_stock",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDaSVfKllAaGlftajLa3vMz8cyOabP1BP-F5nJH2B8Qw9rh0oKO_8JSPH0lJH4h4o-9rNrdzaS2BOMwFyebxfTLFvyKNFR2h6UH_pxfpqvfpF204sPnfgi3I1UBZmYEEhqi84Yr4-8Zcsw1CgBTcwZqgA0PR8DEDjvS0f3WFC02sFWS7Wwr--Nmv-280Io9_Syt59pmH4CFUIdOtvEZY4dZdvz_jqYqHQrGUuuM5uwgEgSuA7mlj7IQ4w",
  },
  {
    id: "leather-belt",
    name: "Đai lưng cột sống da thật Gym chuyên nghiệp",
    category: "Thiết bị",
    price: 620000,
    rating: 4.7,
    status: "in_stock",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDfMOcHsfhnbcLO5z-2GVIDV6gsIg5BMwHBDYJ5RWvyfsDKFvgiXC_yeV9tX516aEp1GLQprQw5oi5HCKfVq651Fsmb-bb_fgPa5hYLcsXWC9dLtScOjS2woFsniYBUQUx6tSQgKXWhlHJ_6gJPzNXjJp1bMDFNWrYTtGWBkuu6C3rSU61DfYvTaxo1FqY3f1wP1_3iyC74z9Iobm98C3jrAWIIjBvjAoycDIMEflVFlPAe3vJD_DHzuw",
  },
  {
    id: "platinum-vitamin",
    name: "Hỗn hợp vitamin khoáng chất Platinum - 90 viên",
    category: "Vitamin",
    price: 540000,
    rating: 4.6,
    status: "in_stock",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAHJm-i_WfbyQrCTQDoAF-YM3Sd72AJvOvTL5JKja2q44CAEWCQgsT4oTb2AyQum6iqLdxL4kYC8ndOW21kXMyMZPmmrNUGtdjbEl9JAZNeWZq65DMpNHjkbFA-AJujGXBndwSxh0ZI0BX7DQM4LMlKcOjyy_YXwHtCbbUwOaNoABxcrMUPaaNpA17H8aCZLfP4j-Fb8CBHSh-2Ybht-rm9BY1HJXNrBT5Qbx-QPJl76wawBIHjJJUrTQ",
  },
  {
    id: "hex-dumbbell",
    name: "Cặp tạ tay cao su Hex Elite - 10kg x 2",
    category: "Thiết bị",
    price: 1200000,
    rating: 5.0,
    status: "in_stock",
    badge: "Mới",
    badgeClassName: "bg-sky-600 text-white",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBy7Nq7eSYKSPJfmrGLEAD6V8IRDs-Nyui_klBkYFWM_MzU881aTQcT1NKF9GvafiLXHCDIKjG5swkv04K323LLYuYyrRgiW7ZNJaop0cH8rseg1kSKj-88jKSLIlv5dzEElASOLnOblrTph5KXaX2jTVYI18_1dO5SKDhPNhtDeLY9vgWHNblT438LfY4QBe5Qcfd-bt3LRwbVT1byugYJ6mmx6NXFHd6ugIbVZGwRSwplEBNaytXQ4Q",
  },
];

function formatCurrency(value) {
  return `${value.toLocaleString("vi-VN")}₫`;
}

function ProductCard({ product, buttonState, onAddToCart }) {
  const inStock = product.status === "in_stock";
  const isAdding = buttonState === "adding";
  const isAdded = buttonState === "added";

  return (
    <article className="product-card group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgb(15_23_42/10%)]">
      <div className="relative aspect-[4/5] overflow-hidden bg-slate-100">
        <img src={product.image} alt={product.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        {product.badge && (
          <span className={`absolute left-3 top-3 rounded-lg px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide ${product.badgeClassName}`}>
            {product.badge}
          </span>
        )}
        <div className="absolute inset-0 flex items-end bg-black/5 p-4 opacity-0 transition-opacity group-hover:opacity-100">
          <button
            type="button"
            disabled={!inStock || isAdding}
            onClick={() => onAddToCart(product)}
            className={`add-to-cart-btn inline-flex h-12 w-full translate-y-4 items-center justify-center gap-2 rounded-2xl px-4 text-sm font-bold text-white opacity-0 shadow-[0_10px_30px_rgb(0_0_0/18%)] transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 disabled:cursor-not-allowed ${
              !inStock ? "bg-slate-400" : isAdded ? "bg-emerald-600" : isAdding ? "bg-slate-700" : "bg-brand-800 hover:bg-brand-900"
            }`}
          >
            <ShoppingCartIcon className="size-5" />
            <span>{!inStock ? "Hết hàng" : isAdding ? "Đang thêm..." : isAdded ? "Đã thêm!" : "Thêm vào giỏ"}</span>
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 flex items-start justify-between gap-3">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-slate-400">{product.category}</span>
          <span className="flex items-center gap-1 rounded-full bg-amber-50 px-2 py-1 text-xs font-bold text-amber-700">
            <StarIcon className="size-3" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <h3 className="mb-4 line-clamp-2 text-base font-bold leading-6 text-slate-900">{product.name}</h3>

        <div className="mt-auto">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-2xl font-extrabold tracking-[-0.04em] text-brand-800">{formatCurrency(product.price)}</span>
            {product.oldPrice && <span className="text-sm font-semibold text-slate-400 line-through">{formatCurrency(product.oldPrice)}</span>}
          </div>
          <div className="mt-3 flex items-center gap-2">
            <span className={`size-2 rounded-full ${inStock ? "bg-brand-700" : "bg-red-500"}`} />
            <span className={`text-xs font-bold ${inStock ? "text-brand-700" : "text-red-600"}`}>{inStock ? "Còn hàng" : "Hết hàng"}</span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function MemberShopPage() {
  const session = getSession();
  const [activeCategory, setActiveCategory] = useState("Tất cả");
  const [priceRange, setPriceRange] = useState("all");
  const [availability, setAvailability] = useState("in_stock");
  const [sortBy, setSortBy] = useState("newest");
  const [query, setQuery] = useState("");
  const [cartCount, setCartCount] = useState(3);
  const [buttonStates, setButtonStates] = useState({});

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    let nextProducts = products.filter((product) => {
      const matchCategory = activeCategory === "Tất cả" || product.category === activeCategory;
      const matchSearch = !normalizedQuery || product.name.toLowerCase().includes(normalizedQuery) || product.category.toLowerCase().includes(normalizedQuery);
      const matchAvailability = availability === "all" || product.status === availability;
      const matchPrice =
        priceRange === "all" ||
        (priceRange === "under_500" && product.price < 500000) ||
        (priceRange === "500_1500" && product.price >= 500000 && product.price <= 1500000) ||
        (priceRange === "over_1500" && product.price > 1500000);

      return matchCategory && matchSearch && matchAvailability && matchPrice;
    });

    if (sortBy === "price_asc") {
      nextProducts = [...nextProducts].sort((a, b) => a.price - b.price);
    }

    if (sortBy === "price_desc") {
      nextProducts = [...nextProducts].sort((a, b) => b.price - a.price);
    }

    if (sortBy === "rating") {
      nextProducts = [...nextProducts].sort((a, b) => b.rating - a.rating);
    }

    return nextProducts;
  }, [activeCategory, availability, priceRange, query, sortBy]);

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  function handleAddToCart(product) {
    if (product.status !== "in_stock") return;

    setButtonStates((current) => ({ ...current, [product.id]: "adding" }));

    window.setTimeout(() => {
      setCartCount((current) => current + 1);
      setButtonStates((current) => ({ ...current, [product.id]: "added" }));

      window.setTimeout(() => {
        setButtonStates((current) => ({ ...current, [product.id]: "idle" }));
      }, 1600);
    }, 650);
  }

  return (
    <MemberLayout activeKey="shop">
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-700">Cửa hàng hội viên</p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-[-0.05em] text-slate-900 sm:text-4xl">Sản phẩm GYM PRO</h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-500">Mua thiết bị tập luyện, phụ kiện và thực phẩm bổ sung dành cho hội viên.</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Link to="/member/cart" className="inline-flex h-11 items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 text-sm font-bold text-slate-700 no-underline shadow-sm transition hover:border-brand-200 hover:bg-brand-50">
              <ShoppingCartIcon className="size-5 text-brand-700" />
              Giỏ hàng
            </Link>
            <span className="absolute -right-2 -top-2 grid size-6 place-items-center rounded-full bg-red-600 text-[11px] font-extrabold text-white">{cartCount}</span>
          </div>
        </div>
      </div>

      <div className="mb-6 flex gap-3 overflow-x-auto pb-2">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
            className={`h-10 shrink-0 rounded-full px-5 text-sm font-bold transition ${
              activeCategory === category
                ? "bg-brand-800 text-white shadow-[0_8px_22px_rgb(7_81_41/18%)]"
                : "bg-white text-slate-600 hover:bg-brand-50 hover:text-brand-800"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <section className="grid gap-6 xl:grid-cols-[280px_1fr]">
        <aside className="space-y-5">
          <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-5 flex items-center gap-2">
              <span className="text-lg">☰</span>
              <h2 className="text-base font-bold text-slate-900">Bộ lọc</h2>
            </div>

            <label className="block">
              <span className="mb-2 block text-xs font-bold text-slate-500">Tìm kiếm</span>
              <input
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Tìm kiếm sản phẩm..."
                className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm outline-none transition focus:border-brand-600 focus:bg-white focus:ring-3 focus:ring-brand-600/10"
              />
            </label>

            <div className="mt-5">
              <p className="mb-3 text-xs font-bold text-slate-500">Khoảng giá</p>
              <div className="space-y-2">
                {[
                  ["all", "Tất cả mức giá"],
                  ["under_500", "Dưới 500.000đ"],
                  ["500_1500", "500.000đ - 1.500.000đ"],
                  ["over_1500", "Trên 1.500.000đ"],
                ].map(([value, label]) => (
                  <label key={value} className="flex cursor-pointer items-center gap-2 text-sm text-slate-600 hover:text-slate-900">
                    <input type="radio" name="priceRange" value={value} checked={priceRange === value} onChange={(event) => setPriceRange(event.target.value)} className="text-brand-700 focus:ring-brand-700" />
                    {label}
                  </label>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <p className="mb-3 text-xs font-bold text-slate-500">Trạng thái</p>
              <div className="space-y-2">
                {[
                  ["all", "Tất cả"],
                  ["in_stock", "Còn hàng"],
                  ["out_stock", "Đã hết"],
                ].map(([value, label]) => (
                  <label key={value} className="flex cursor-pointer items-center gap-2 text-sm text-slate-600 hover:text-slate-900">
                    <input type="radio" name="availability" value={value} checked={availability === value} onChange={(event) => setAvailability(event.target.value)} className="text-brand-700 focus:ring-brand-700" />
                    {label}
                  </label>
                ))}
              </div>
            </div>

            <label className="mt-5 block">
              <span className="mb-2 block text-xs font-bold text-slate-500">Sắp xếp theo</span>
              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-brand-600 focus:ring-3 focus:ring-brand-600/10"
              >
                <option value="newest">Mới nhất</option>
                <option value="price_asc">Giá: thấp đến cao</option>
                <option value="price_desc">Giá: cao đến thấp</option>
                <option value="rating">Đánh giá cao nhất</option>
              </select>
            </label>
          </section>

          <section className="relative overflow-hidden rounded-3xl bg-brand-800 p-5 text-white shadow-[0_18px_45px_rgb(7_81_41/16%)]">
            <div className="relative z-10">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-200">Ưu đãi hội viên</p>
              <h2 className="mt-2 text-xl font-extrabold tracking-[-0.04em]">Giảm thêm 10%</h2>
              <p className="mt-2 text-sm leading-6 text-white/75">Áp dụng cho thực phẩm bổ sung khi mua tại quầy GYM PRO.</p>
              <button type="button" className="mt-4 rounded-xl bg-white px-4 py-2 text-xs font-bold text-brand-800">Xem ngay</button>
            </div>
            <ShoppingBagIcon className="absolute -bottom-8 -right-8 size-32 rotate-12 text-white/10" />
          </section>
        </aside>

        <section>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-semibold text-slate-500">
              Hiển thị <strong className="text-slate-900">{filteredProducts.length}</strong> sản phẩm
            </p>
            <p className="text-xs text-slate-400">UI cửa hàng đang dùng dữ liệu mock, chưa gọi API thanh toán.</p>
          </div>

          {filteredProducts.length ? (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 2xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} buttonState={buttonStates[product.id]} onAddToCart={handleAddToCart} />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <ShoppingBagIcon className="mx-auto size-10 text-slate-300" />
              <h2 className="mt-3 text-lg font-bold text-slate-900">Không có sản phẩm phù hợp</h2>
              <p className="mt-1 text-sm text-slate-500">Hãy đổi bộ lọc hoặc từ khóa tìm kiếm.</p>
            </div>
          )}

          <div className="mt-10 flex justify-center gap-2">
            {["‹", "1", "2", "3", "›"].map((item) => (
              <button
                key={item}
                type="button"
                className={`grid size-10 place-items-center rounded-xl border text-sm font-bold transition ${
                  item === "1" ? "border-brand-800 bg-brand-800 text-white" : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </section>
      </section>
    </MemberLayout>
  );
}
