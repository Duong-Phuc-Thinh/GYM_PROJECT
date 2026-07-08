import { Link } from "react-router";
import Brand from "../components/Brand";
import { ArrowRightIcon, CardIcon, CheckIcon, DumbbellIcon, HomeIcon, MailIcon, PhoneIcon, ShoppingBagIcon, ShoppingCartIcon, SparkleIcon, StarIcon } from "../components/Icons";

const images = {
  hero: "https://lh3.googleusercontent.com/aida-public/AB6AXuDKPJKgFZnmoJpxciumJLhXdKmozp46tUHt2iYc8W6H67aJTN7DOumumGLWSRDx24uFqHljMB6X4GUnSrVU_R5Mbz0pmfQnOFkr-lpwjD5iAtmDv_FVen1NvgoQDwy_qJzGnorJQTkf1jSPxyAasEu6q9_aSlt8xJ755RGZwL6DQV1YKVFS95mSadLyCsBYqHhIj3vyTnu3M2Hln8CVu3HY0YmVIylGq2PbFmrkqFvmExLVeO5zJ-Pziw",
  trainers: [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDT2VcsJZXxF8qbe6ox8chDmHxqUNhybEot1pqFmbskGMgCAD58FIBEZJNz71-Idm5eewwWRh3WP1rtI400WqXeFGlpPYKKdjXr3_LqRp0kZwDYSIgHCAafFIstvoSwdnINfuFer3NkCsrpZod9bvEzVqr9wqb36o27mjbEqhfGxYqZTJR_IpJmux5i4aTOCif78vnjLSKjhbpMtX8pLEM-5FtyJAkmh4t24iKYwBsD2L7urzqRJtlM4Q",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDMqWJYuVNFMuwcZWUWqDTJet3jnNupoUJnR9WxuOw3u0iy-2mzim-yivJ_-4iGNX2UpntUJnRW4ZBJQVQa69QlUV4A-TzPRctTloPsN8v5MsfgNon7av3wDPMbMFf5RyMIJ9kCZntm3JNqhtmTp6uJhLIj3k5ZXJcpOOoVGl6tHRuVG4feJj2ALNj_8hbFdmDY0uBqxDf3YBFIXPmQHzKF0IVR_hTsCtIlYLi62LTWUqQ5OZUnMfI8Mw",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAQiTuTjysOIPrQaPK6LW8CODIQcGUEE_61tBbzTYh34x-Y_F3FWnjvSRb7yiyvFTqKA5sDPwOK_BA0MLIHyI6aGo9cK5X2Rah-sItBaVut6ouUSEtFE6Sn8z2wZplBm8y5WV9BbF1CpBne1TAoS7lrrSJk_xRUpI9OoNyYcWs0Rs9bDNGIVpviQfLGCUIa_n2XCEk5YdeVJGv3al9MUrw-RZMGimd0Nk9xRBl_AJ4--7NFOAv2UDFrdA",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAYCpnVkLA9AiEiSjj3tBcedyoLayfkBYqscy3qjWcuTn3xqmCAvvI_Jy0CQj4zQ9zWmypWiHus9z2LxE7JqOz84FgZtkvnH9YWNW2xu46iwF5eKYmMV5W8kHQFzXw5SbhdNhLRgzEoogV59CZG4hTU5iMSKp1b0U1_N3OvprJNaKcEXk1rMDuybFCV4rkLLdEzweeIwo5bLNATPlsDTvvR0XVGBFOMFEdAvMcwUTTVhXYYrQgZHJov7g",
  ],
  classes: [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuB_Lxd-P40FFIcC_4EbNdCk2oXI7H1kR-WPytOpu7pDA--DXPpMlJD1gWyeoPJjwLshkQg0hmVgoS7hBJ1QvSOuiNm3FjvHQ-FqIVWwaqoymBuY8YTkGHculT3K6qBC8BMXFxADcaCgP4vNHFuYLLn2bICdupIrzTfwTETjUhMYuTVNm1z8lcKrq5scylKrwXvq-42yHjHRDzz962G35lXSSzXJhyIjGzuREDXOgFmIx7PW2tDxkFSC_w",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBgdhN2l4anP8gmpUJZpaypgnw0RH19WPh3AOCQ-vHtJPgj7IqveorwliqPxgyLtEB18xmVZ1Eg8Rj01q4RXfeOtDsDhtSSMGShxFVnrGk9JZWz3tPn4PgoHwlmUJJaI1qs-vb5lR_C3fXlHUBHnwR8g4BgI8iKTtm4s8aF50QlMwVFk0oRVJdsN42Vl3VVHRxRpCY5De0snTnz52EQxSEmrFTICZ4dxPcJ1CLj5oiAqKOn5gitlem_uA",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDthCa-sPSbYM4WumQcJqcbnIu94rDhh_qz9BwsKDaL8UVp-3u_heXkCRac4_6Zw-_MFb9bmTuWoDIuxypDSMoAvuFNgSwBZZw-KCiu1_t6plDtzXiAKWJQx94dqtbU_PU9N9XSDANWwju97xT5IBYbep3h-Z9VmxuCP2vzLSyVoXvxBravU1xwJuJ4CSFmQ8gQ-vFW1-THU0v4oa09CuGr-D6ZcjSYEBZ0lfTAYog_bXQQkh4WR0Q2kQ",
  ],
  products: [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuD4tjPkOWgc6UEPNwCog1gYMJSWqV9I5aDUrUFGQEEVaFFYbETZt_coU_zqk9oN_RwFKWxNpWrVHL9ROI-wDQl_928k54WWI0UPPxhCOO_SbLJUvE8NrnSKMamfDUZ-85tmnAnwUCRcVzchiX5YsTnWn7b3vWDQNG5qIs48bAROkQUtY6Btpl8E22PxpOv8vphGtD9ipq-8DCCdH5TGxNrPEf8NBXbMbGzJbxMBpUoD9fJaz6_qujGbzQ",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBM8l_INjWjhEzsaFnWMJXf0VYtx6ir3B1sPXPgxEJjTBjCtrWTJxSf6FiVOydQV3KAubIgidbuDpNoM4aM1wQXXxiWd5uhIMOI2_s3wSJhC_hyT7eecB30QGJ2BHuzwO4IUpnaF9BcRujToOOgxVyU_RhKbWosvOxyWIIESnFAmXDGDLJWbifIrwMayJ0sZHzZ5JK-XJNQBkAdwr4MdErroocqfix8j8AbNlO1Tlkvx9mmD0A57g0IUg",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDBXqNbxyf0rOr55tkw-OOlfe7QhytJBCBFh20M9a_p42ul_vso-kyC46a652ZpQgtfzyvA0YnqK0i5SGc2xUkuXRqubix1IHw3pWsnUr9hxe464t4SuPyy5-hjNlAxk2ZftdCAUjtCzg7dCvVP_1MmNUo7qdM97CtO08pTO_qc_f0F7WZtCfmlrvctK2L-VsSyBd7mdile8FLD5e9cL3LI1tMNjl_Q0oCEpClttbcuBgJ-D9CkO_3qSg",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBIPgEWaS1-GdYfORtfXR2ReLMX_kAZ0t7IWHkp7q3JRjJSQDC76C2RVIkw_sVj3s4ONYdV09R-e1JJkdOT-qr8wh-UeUYYpHFSNrvk_V8U7OnaL_1YZwRhsmqeh2mBIh0eP-JKn7wGNURLOgk7tfzFnK9Fbu28GPMpAukAqYpKarD_3onqdI04Ef4BB8uzE4BqoJyn4vD1a5CQ35NvydXsVnwYVhAtuOWLi1OJoo5aPcX_LKruXSRrHg",
  ],
  members: [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBXixFFWqLdxNnNxg-8pJocjf9HcW4bhaa5Ov95sd4xTqgCayDt6lPI8f3x20Ujq8zti7k1Iv-XosSdmZAYhCHiIi-FQ9jL0H6AVvA6iopjsmMo7aRQCUerm9GvdNgk-7eykyKomniJPovWjoCP49O5O85zrC4UpOX1otEB5ljTz4lhrl7NXv93uhQtxgQjjXEoJk00kwH-Osci-oaS4PTsZApkZyG6xGCFdeTMj9TgHywQkqXKu6NggQ",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAwodX91c8PSQDPHKEcK07Um9jgiVV-HuuETFRtlK7GBdt5Q5tcICxaZQfuXCrqlLuozZ7c5r2sRryueKQorvNBFUnrb6I8C81ooTm3E6cW9MN-AbXNhfOBT2BSg7dUZEU9TXaJjlfYfA-1IyySQmZ-snpzO38cqAVDdG-gLoDx5jKseQ0mKc-s1r_RApn6T-XOYDBlEVASYQoHXva83pARD7P_HKYJLaczH_c7Nrz9oPaR5YghzUVvhw",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuA841kpjcppF3VR3W0rp5C6RV6ejJKy0Y26XnUCMhctzBFQT-sRm2fmEOZhDUXfIjh4u-YhwpzC7Zs2QvBz7fUUZG5aKQmCi1joeNoULkgJTyg2dsdYl54TiodeLvBcT-xKwmRC31fJe83jx1v6Sft-GdVkS-YfoOahOLhcWD76i6n-8AOKOjN_c-D6m9TThY1k0eawhYCiHWNsV5n4nJXtpu977fsHgiY--__5XJxzpkp8LV2bCjlrGQ",
  ],
};

const plans = [
  {
    name: "Gói Cơ bản",
    price: "499.000",
    features: ["Sử dụng máy tập hiện đại", "Tủ đồ cá nhân & nhà tắm", "Đánh giá thể trạng ban đầu"],
  },
  {
    name: "Gói Tiêu chuẩn",
    price: "799.000",
    featured: true,
    features: ["Tất cả quyền lợi gói Cơ bản", "3 lớp Group-X mỗi tháng", "2 buổi tư vấn lộ trình với PT"],
  },
  {
    name: "Gói Premium",
    price: "1.299.000",
    features: ["Không giới hạn các lớp học", "Miễn phí InBody hàng tháng", "Ưu đãi 20% tại cửa hàng"],
  },
];

const trainers = [
  { name: "Trần Minh Quân", role: "HLV Trưởng · Chuyên gia HIIT" },
  { name: "Lê Kim Chi", role: "Master Yoga & Pilates" },
  { name: "Nguyễn Hoàng Nam", role: "HLV Boxing & Đối kháng" },
  { name: "Phạm Thu Thảo", role: "HLV Strength & Conditioning" },
];

const classes = [
  { name: "Yoga Balance", tag: "Cân bằng cơ thể", text: "Kết hợp hơi thở và chuyển động để cải thiện độ dẻo dai, giảm căng thẳng và cân bằng năng lượng." },
  { name: "Boxing Core", tag: "Bứt phá giới hạn", text: "Rèn luyện phản xạ, sức bền và giải phóng năng lượng với những bài tập đối kháng đầy hứng khởi." },
  { name: "HIIT Power", tag: "Đốt mỡ siêu tốc", text: "Bài tập cường độ cao ngắt quãng giúp tối ưu trao đổi chất và giảm mỡ thừa hiệu quả." },
];

const products = [
  { name: "Whey Isolate Platinum 2kg", category: "Thực phẩm bổ sung", price: "1.850.000đ" },
  { name: "Găng tay Gym Pro Grip", category: "Phụ kiện", price: "350.000đ" },
  { name: "Bình Shaker Inox 700ml", category: "Dụng cụ", price: "220.000đ" },
  { name: "Bộ dây kháng lực Power Band", category: "Phụ kiện", price: "450.000đ" },
];

const testimonials = [
  { name: "Nguyễn Thu Hà", time: "Hội viên 8 tháng", quote: "Môi trường tập luyện ở GYM PRO cực kỳ chuyên nghiệp. Mình đã giảm được 5kg mỡ chỉ sau 2 tháng tập cùng PT Quân." },
  { name: "Phạm Văn Mạnh", time: "Hội viên 1 năm", quote: "Tôi thích các lớp Boxing buổi tối. Huấn luyện viên hướng dẫn kỹ thuật và tạo không khí cực kỳ năng động." },
  { name: "Lê Thanh Mai", time: "Hội viên 1,5 năm", quote: "Gói Premium thực sự xứng đáng. Mình được dùng phòng sauna và tham gia các lớp Yoga không giới hạn." },
];

function SectionHeading({ eyebrow, title, description, align = "center" }) {
  return (
    <div className={`mb-12 ${align === "center" ? "mx-auto max-w-2xl text-center" : ""}`}>
      {eyebrow && (
        <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-700">
          <SparkleIcon className="size-3.5" />
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-bold tracking-[-0.04em] text-slate-900 sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 text-sm leading-6 text-slate-500 sm:text-base">{description}</p>}
    </div>
  );
}

function Header() {
  const nav = [
    ["Trang chủ", "#home"], ["Gói tập", "#packages"], ["Huấn luyện viên", "#trainers"],
    ["Lớp học", "#classes"], ["Cửa hàng", "#store"], ["Liên hệ", "#contact"],
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/60 bg-white/80 backdrop-blur-2xl backdrop-saturate-[180%] animate-fade-in-down">
      <nav className="section-shell flex h-[72px] items-center justify-between gap-6" aria-label="Điều hướng chính">
        <Brand />
        <div className="hidden items-center gap-7 lg:flex">
          {nav.map(([label, href], index) => (
            <a key={href} href={href} className={`relative text-xs font-semibold no-underline transition-all duration-300 hover:text-brand-700 ${index === 0 ? "text-brand-700" : "text-slate-600"} after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:w-0 after:rounded-full after:bg-brand-700 after:transition-all after:duration-300 hover:after:w-full`}>{label}</a>
          ))}
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <Link to="/login" className="hidden rounded-xl px-3 py-2 text-xs font-semibold text-slate-600 no-underline transition-all duration-300 hover:bg-brand-50 hover:text-brand-700 sm:block">Đăng nhập</Link>
          <Link to="/register" className="rounded-xl bg-brand-800 px-4 py-2.5 text-xs font-bold text-white no-underline shadow-[0_4px_16px_rgb(7_81_41/20%)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-900 hover:shadow-[0_8px_24px_rgb(7_81_41/30%)] sm:px-5">Đăng ký ngay</Link>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="gradient-hero hero-pattern relative overflow-hidden pb-16 pt-32 sm:pb-20 sm:pt-36 lg:py-32">
      {/* Floating decorative elements */}
      <div className="pointer-events-none absolute left-[5%] top-[20%] size-64 rounded-full bg-brand-600/8 blur-[80px] animate-blob" />
      <div className="pointer-events-none absolute right-[10%] bottom-[10%] size-48 rounded-full bg-brand-200/30 blur-[60px] animate-blob delay-400" />
      <div className="pointer-events-none absolute left-[40%] top-[60%] size-32 rounded-full bg-emerald-300/10 blur-[50px] animate-blob delay-700" />

      <div className="section-shell relative grid items-center gap-14 lg:grid-cols-2">
        <div className="animate-slide-in-left">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-200/80 bg-brand-50/80 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.17em] text-brand-700 shadow-[0_2px_12px_rgb(9_99_50/8%)] backdrop-blur-sm">
            <span className="flex size-2 rounded-full bg-brand-600 animate-pulse" />
            Không gian tập luyện thế hệ mới
          </p>
          <h1 className="text-[42px] font-extrabold leading-[1.08] tracking-[-0.055em] text-slate-900 sm:text-[58px] lg:text-[64px]">
            Nâng tầm vóc dáng,<br /><span className="text-gradient">khẳng định bản thân</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            Hệ thống phòng tập hiện đại với đội ngũ PT chuyên nghiệp và lộ trình cá nhân hóa, giúp bạn đạt mục tiêu thể hình hiệu quả hơn.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#packages" className="group inline-flex h-13 items-center gap-2 rounded-xl bg-brand-800 px-6 text-sm font-bold text-white no-underline shadow-[0_10px_28px_rgb(7_81_41/22%)] transition-all duration-400 hover:-translate-y-1 hover:bg-brand-900 hover:shadow-[0_16px_40px_rgb(7_81_41/30%)]">
              Xem gói tập <ArrowRightIcon className="size-[18px] transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a href="#consultation" className="inline-flex h-13 items-center rounded-xl border border-slate-300/80 bg-white/80 px-6 text-sm font-bold text-slate-700 no-underline backdrop-blur-sm transition-all duration-300 hover:border-brand-600 hover:bg-brand-50 hover:text-brand-700 hover:shadow-[0_4px_16px_rgb(9_99_50/10%)]">Đăng ký tư vấn</a>
          </div>
        </div>

        <div className="relative animate-slide-in-right">
          <div className="absolute inset-4 translate-x-8 rounded-full bg-brand-600/15 blur-3xl animate-blob delay-200" />
          <div className="relative overflow-hidden rounded-[28px] border-[6px] border-white/80 bg-slate-200 shadow-[0_28px_70px_rgb(22_50_33/20%)] animate-float" style={{ animationDuration: "8s" }}>
            <img src={images.hero} alt="Hội viên tập luyện trong phòng gym hiện đại" className="aspect-[4/3] w-full object-cover" />
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl border border-white/20 bg-slate-950/65 p-4 text-white backdrop-blur-xl sm:left-6 sm:right-auto sm:w-[270px]">
              <div><strong className="block text-sm">Tư vấn lộ trình miễn phí</strong><span className="mt-1 block text-xs text-white/65">Cùng chuyên gia GYM PRO</span></div>
              <span className="grid size-10 place-items-center rounded-xl bg-brand-100 text-brand-900 shadow-[0_4px_12px_rgb(9_99_50/15%)] transition-transform duration-300 hover:scale-110"><DumbbellIcon className="size-5" /></span>
            </div>
          </div>
          {/* Floating badge */}
          <div className="absolute -left-4 top-12 hidden rounded-2xl border border-white/50 bg-white/90 p-3 shadow-[0_8px_30px_rgb(0_0_0/8%)] backdrop-blur-xl lg:block animate-fade-in-up delay-600">
            <div className="flex items-center gap-2">
              <span className="grid size-8 place-items-center rounded-lg bg-amber-100 text-amber-600"><StarIcon className="size-4" /></span>
              <div>
                <p className="text-xs font-bold text-slate-900">4.9/5</p>
                <p className="text-[10px] text-slate-500">1200+ đánh giá</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const stats = [["1.200+", "Hội viên"], ["15+", "Huấn luyện viên"], ["20+", "Lớp mỗi tuần"], ["05:30–22:30", "Mở cửa hằng ngày"]];
  return (
    <section className="relative border-y border-slate-200/80 bg-white py-9 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-brand-50/30 via-transparent to-brand-50/30" />
      <div className="section-shell relative grid grid-cols-2 gap-y-8 md:grid-cols-4">
        {stats.map(([value, label], index) => (
          <div key={label} className={`text-center animate-fade-in-up ${index % 2 ? "border-l border-slate-200" : ""} md:border-l md:first:border-l-0`} style={{ animationDelay: `${index * 0.1}s` }}>
            <strong className="block text-xl font-bold tracking-[-0.03em] text-brand-700 sm:text-2xl">{value}</strong>
            <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.13em] text-slate-400 sm:text-[11px]">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Packages() {
  return (
    <section id="packages" className="gradient-mesh py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading eyebrow="Hội viên GYM PRO" title="Gói tập phù hợp với bạn" description="Chọn lộ trình phù hợp để bắt đầu hành trình thay đổi bản thân ngay hôm nay." />
        <div className="grid gap-6 lg:grid-cols-3 lg:items-center">
          {plans.map((plan, index) => (
            <article key={plan.name} className={`card-hover-lift card-glow relative flex min-h-[355px] flex-col rounded-2xl bg-white/90 p-7 backdrop-blur-sm animate-fade-in-up sm:p-8 ${plan.featured ? "border-2 border-brand-700 shadow-[0_18px_45px_rgb(7_81_41/12%)] lg:min-h-[385px] lg:py-10 animate-pulse-glow" : "border border-slate-200/80"}`} style={{ animationDelay: `${index * 0.15}s` }}>
              {plan.featured && <span className="absolute right-6 top-0 -translate-y-1/2 rounded-full bg-brand-800 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white shadow-[0_4px_12px_rgb(7_81_41/25%)]">Phổ biến nhất</span>}
              <h3 className="text-lg font-bold text-slate-900">{plan.name}</h3>
              <div className="mt-3 flex items-baseline gap-1"><strong className="text-3xl font-bold tracking-[-0.04em] text-gradient">{plan.price}</strong><span className="text-xs text-slate-400">đ/tháng</span></div>
              <ul className="my-7 flex-grow space-y-4">
                {plan.features.map((feature) => <li key={feature} className="flex items-center gap-3 text-sm text-slate-600"><span className="grid size-5 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-100 to-brand-200 text-brand-700 shadow-[0_2px_6px_rgb(9_99_50/12%)]"><CheckIcon className="size-3.5" /></span>{feature}</li>)}
              </ul>
              <button type="button" className={`h-11 rounded-xl text-sm font-bold transition-all duration-300 ${plan.featured ? "bg-brand-800 text-white shadow-[0_6px_20px_rgb(7_81_41/20%)] hover:-translate-y-0.5 hover:bg-brand-900 hover:shadow-[0_10px_28px_rgb(7_81_41/30%)]" : "border border-brand-700/80 text-brand-700 hover:bg-brand-800 hover:text-white hover:shadow-[0_6px_20px_rgb(7_81_41/18%)]"}`}>Chọn gói này</button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Trainers() {
  return (
    <section id="trainers" className="relative bg-[#f1f4f2] py-20 sm:py-24 overflow-hidden">
      <div className="pointer-events-none absolute -right-32 -top-32 size-64 rounded-full bg-brand-200/20 blur-[80px]" />
      <div className="section-shell relative">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <SectionHeading eyebrow="Đồng hành cùng bạn" title="Đội ngũ chuyên gia" description="Những huấn luyện viên giàu kinh nghiệm, tận tâm đồng hành cùng bạn." align="left" />
          <button type="button" className="group mb-12 inline-flex items-center gap-2 text-sm font-bold text-brand-700 transition-all duration-300 hover:gap-3">Xem tất cả <ArrowRightIcon className="size-4 transition-transform duration-300 group-hover:translate-x-1" /></button>
        </div>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {trainers.map((trainer, index) => (
            <article key={trainer.name} className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm card-hover-lift animate-fade-in-up" style={{ animationDelay: `${index * 0.12}s` }}>
              <div className="relative aspect-[3/4] overflow-hidden bg-slate-200">
                <img src={images.trainers[index]} alt={`Huấn luyện viên ${trainer.name}`} className="h-full w-full object-cover transition-all duration-700 group-hover:scale-110" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute bottom-3 left-3 right-3 translate-y-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-bold text-brand-700 backdrop-blur-sm">
                    <span className="size-1.5 rounded-full bg-brand-600" /> Xem hồ sơ
                  </span>
                </div>
              </div>
              <div className="p-4 sm:p-5"><h3 className="text-sm font-bold text-slate-900 sm:text-base">{trainer.name}</h3><p className="mt-1 text-[10px] leading-4 text-slate-500 sm:text-xs">{trainer.role}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Classes() {
  return (
    <section id="classes" className="bg-white py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading eyebrow="Năng lượng mỗi ngày" title="Lớp học nổi bật" description="Đa dạng bộ môn, thời gian linh hoạt và huấn luyện viên luôn sẵn sàng hỗ trợ." />
        <div className="grid gap-7 md:grid-cols-3">
          {classes.map((item, index) => (
            <article key={item.name} className="group animate-fade-in-up" style={{ animationDelay: `${index * 0.15}s` }}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-200 shadow-[0_8px_30px_rgb(0_0_0/8%)]">
                <img src={images.classes[index]} alt={`Lớp ${item.name}`} className="h-full w-full object-cover transition-all duration-700 group-hover:scale-110" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute left-4 top-4 rounded-lg bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.11em] text-brand-700 shadow-[0_2px_8px_rgb(0_0_0/8%)] backdrop-blur-sm transition-transform duration-300 group-hover:scale-105">{item.tag}</span>
              </div>
              <h3 className="mt-5 text-xl font-bold text-slate-900 transition-colors duration-300 group-hover:text-brand-700">{item.name}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">{item.text}</p>
              <button type="button" className="group/btn mt-4 inline-flex items-center gap-2 text-xs font-bold text-brand-700 transition-all duration-300 hover:gap-3">Tìm hiểu thêm <ArrowRightIcon className="size-4 transition-transform duration-300 group-hover/btn:translate-x-1" /></button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Store() {
  return (
    <section id="store" className="gradient-mesh py-20 sm:py-24">
      <div className="section-shell">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><SectionHeading eyebrow="GYM PRO Store" title="Cửa hàng phụ kiện" description="Sản phẩm hỗ trợ tập luyện chính hãng, chất lượng cao." align="left" /><button type="button" className="mb-12 h-10 rounded-xl border border-slate-300/80 bg-white/80 px-5 text-xs font-bold text-slate-700 backdrop-blur-sm transition-all duration-300 hover:border-brand-600 hover:bg-brand-50 hover:text-brand-700 hover:shadow-[0_4px_16px_rgb(9_99_50/10%)]">Xem tất cả</button></div>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {products.map((product, index) => (
            <article key={product.name} className="card-hover-lift card-glow rounded-2xl border border-slate-200/80 bg-white/90 p-3 backdrop-blur-sm animate-fade-in-up sm:p-4" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="aspect-square overflow-hidden rounded-xl bg-gradient-to-br from-slate-50 to-slate-100"><img src={images.products[index]} alt={product.name} className="h-full w-full object-contain p-3 transition-all duration-500 hover:scale-110 sm:p-5" loading="lazy" /></div>
              <p className="mt-4 text-[9px] font-bold uppercase tracking-[0.1em] text-slate-400 sm:text-[10px]">{product.category}</p><h3 className="mt-1 min-h-10 text-xs font-bold leading-5 text-slate-800 sm:text-sm">{product.name}</h3><p className="mt-2 text-sm font-bold text-gradient sm:text-lg">{product.price}</p>
              <button type="button" className="mt-4 flex h-9 w-full items-center justify-center gap-2 rounded-lg bg-slate-100/80 text-[10px] font-bold text-slate-700 transition-all duration-300 hover:bg-brand-800 hover:text-white hover:shadow-[0_4px_12px_rgb(7_81_41/20%)] sm:text-xs"><ShoppingCartIcon className="size-4" /> Thêm vào giỏ</button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading eyebrow="Cộng đồng GYM PRO" title="Tiếng nói hội viên" description="Câu chuyện thực tế từ những người đã thay đổi cùng GYM PRO." />
        <div className="grid gap-5 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <article key={item.name} className="card-hover-lift relative overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-br from-white to-slate-50/50 p-6 animate-fade-in-up sm:p-7" style={{ animationDelay: `${index * 0.15}s` }}>
              <span className="absolute right-6 top-4 text-5xl font-bold leading-none text-brand-700/8">"</span>
              <div className="absolute -right-8 -top-8 size-24 rounded-full bg-brand-100/30 blur-2xl" />
              <div className="relative">
                <div className="mb-4 flex gap-0.5 text-amber-400">
                  {[...Array(5)].map((_, i) => <StarIcon key={i} className="size-4" />)}
                </div>
                <blockquote className="min-h-24 text-sm italic leading-6 text-slate-600">"{item.quote}"</blockquote>
                <div className="section-divider my-5" />
                <div className="flex items-center gap-3">
                  <img src={images.members[index]} alt={item.name} className="size-11 rounded-full object-cover ring-2 ring-brand-100 ring-offset-2" loading="lazy" />
                  <div><strong className="block text-sm text-slate-900">{item.name}</strong><span className="mt-0.5 block text-[10px] font-semibold text-brand-700">{item.time}</span></div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Consultation() {
  return (
    <section id="consultation" className="animated-gradient relative overflow-hidden py-16 text-white sm:py-20">
      {/* Floating decorative circles */}
      <span className="absolute -right-20 -top-20 size-80 rounded-full border border-white/10 animate-blob" />
      <span className="absolute -bottom-32 -left-16 size-72 rounded-full border border-white/10 animate-blob delay-400" />
      <span className="absolute right-1/4 top-1/3 size-4 rounded-full bg-white/20 animate-float" />
      <span className="absolute left-1/3 bottom-1/4 size-3 rounded-full bg-white/15 animate-float delay-300" />
      <span className="absolute right-1/3 top-1/4 size-2 rounded-full bg-white/25 animate-float delay-600" />
      
      <div className="relative mx-auto max-w-3xl px-5 text-center">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-emerald-200/80">Bắt đầu ngay hôm nay</p>
        <h2 className="text-3xl font-bold tracking-[-0.04em] sm:text-4xl">Sẵn sàng để thay đổi bản thân?</h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-white/65 sm:text-base">Để lại thông tin để nhận tư vấn lộ trình tập luyện và ưu đãi dành cho hội viên mới.</p>
        <div className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
          <input type="tel" placeholder="Số điện thoại của bạn" className="h-13 flex-1 rounded-xl border border-white/15 bg-white/95 px-5 text-sm text-slate-800 outline-none shadow-[0_4px_20px_rgb(0_0_0/10%)] backdrop-blur-sm placeholder:text-slate-400 transition-all duration-300 focus:ring-3 focus:ring-white/20 focus:shadow-[0_8px_30px_rgb(0_0_0/15%)]" />
          <button type="button" className="h-13 rounded-xl bg-white px-6 text-sm font-bold text-brand-800 shadow-[0_4px_20px_rgb(0_0_0/10%)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-50 hover:shadow-[0_8px_30px_rgb(0_0_0/15%)]">Gửi yêu cầu ngay</button>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact" className="bg-[#fbfcfb] pb-24 pt-16 lg:pb-8">
      <div className="section-shell">
        <div className="grid gap-10 border-b border-slate-200 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          <div><Brand /><p className="mt-5 max-w-xs text-sm leading-6 text-slate-500">Hệ thống phòng tập tiêu chuẩn cao, mang lại trải nghiệm tập luyện chuyên nghiệp và hiệu quả.</p></div>
          <div><h3 className="text-sm font-bold text-slate-900">Dịch vụ</h3><ul className="mt-5 space-y-3 text-xs text-slate-500"><li>Tập luyện cá nhân PT</li><li>Lớp Group-X</li><li>Yoga & Thiền</li><li>Chế độ dinh dưỡng</li></ul></div>
          <div><h3 className="text-sm font-bold text-slate-900">Hỗ trợ</h3><ul className="mt-5 space-y-3 text-xs text-slate-500"><li><a href="#">Điều khoản dịch vụ</a></li><li><a href="#">Chính sách bảo mật</a></li><li><a href="#">Câu hỏi thường gặp</a></li><li><a href="#">Liên hệ hợp tác</a></li></ul></div>
          <div><h3 className="text-sm font-bold text-slate-900">Liên hệ</h3><ul className="mt-5 space-y-4 text-xs leading-5 text-slate-500"><li className="flex gap-3"><span className="mt-0.5 text-brand-700">●</span>123 Đường Fitness, Quận 1, TP. Hồ Chí Minh</li><li className="flex items-center gap-3"><PhoneIcon className="size-4 text-brand-700" />1900 6789</li><li className="flex items-center gap-3"><MailIcon className="size-4 text-brand-700" />info@gympro.vn</li></ul></div>
        </div>
        <div className="flex flex-col items-center justify-between gap-3 pt-7 text-[11px] text-slate-400 sm:flex-row"><p>© 2026 GYM PRO Vietnam</p><div className="flex gap-6"><a href="#">Điều khoản</a><a href="#">Hỗ trợ</a></div></div>
      </div>
    </footer>
  );
}

function MobileNav() {
  const items = [
    { icon: HomeIcon, label: "Trang chủ", href: "#home" },
    { icon: CardIcon, label: "Gói tập", href: "#packages" },
    { icon: DumbbellIcon, label: "Lớp học", href: "#classes" },
    { icon: ShoppingBagIcon, label: "Cửa hàng", href: "#store" },
  ];
  return <nav className="fixed inset-x-0 bottom-0 z-50 grid h-17 grid-cols-4 border-t border-slate-200/80 bg-white/95 px-2 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden" aria-label="Điều hướng di động">{items.map(({ icon: Icon, label, href }, index) => <a key={href} href={href} className={`flex flex-col items-center justify-center gap-1 text-[10px] font-semibold no-underline transition-all duration-300 ${index === 0 ? "text-brand-700" : "text-slate-500 hover:text-brand-700"}`}><Icon className="size-5" />{label}</a>)}</nav>;
}

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 custom-scrollbar">
      <Header />
      <main><Hero /><Stats /><Packages /><Trainers /><Classes /><Store /><Testimonials /><Consultation /></main>
      <Footer />
      <MobileNav />
    </div>
  );
}
