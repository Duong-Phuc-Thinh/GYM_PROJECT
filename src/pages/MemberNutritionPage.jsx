import { useMemo, useState } from "react";
import { Navigate } from "react-router";
import MemberLayout from "../components/MemberLayout";
import { FireIcon, HeartIcon, SparkleIcon, TrendUpIcon } from "../components/Icons";
import { getSession } from "../lib/auth";

const activityFactors = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  very_active: 1.9,
};

const activityOptions = [
  { value: "sedentary", label: "Ít vận động (văn phòng)" },
  { value: "light", label: "Vận động nhẹ (1-3 ngày/tuần)" },
  { value: "moderate", label: "Vừa (3-5 ngày/tuần)" },
  { value: "active", label: "Năng động (6-7 ngày/tuần)" },
  { value: "very_active", label: "Rất năng động (vận động viên)" },
];

const goalOptions = [
  { value: "lose", label: "Giảm cân", detail: "Calorie Deficit", adjustment: -300 },
  { value: "maintain", label: "Duy trì", detail: "Maintenance", adjustment: 0 },
  { value: "gain", label: "Tăng cân", detail: "Calorie Surplus", adjustment: 300 },
];

const mealTemplates = [
  { meal: "Bữa sáng", name: "Yến mạch qua đêm với trái cây", baseKcal: 420, portion: "1 bát", protein: 15, carbs: 65, fat: 8, tone: "bg-amber-50 text-amber-700", icon: "☀️" },
  { meal: "Bữa trưa", name: "Ức gà áp chảo & gạo lứt", baseKcal: 580, portion: "200g gà", protein: 45, carbs: 50, fat: 12, tone: "bg-sky-50 text-sky-700", icon: "🍱" },
  { meal: "Bữa phụ", name: "Hạnh nhân & sữa chua Hy Lạp", baseKcal: 250, portion: "30g hạt", protein: 18, carbs: 12, fat: 15, tone: "bg-slate-100 text-slate-700", icon: "🥣" },
  { meal: "Bữa tối", name: "Phi lê cá hồi hấp & bông cải", baseKcal: 600, portion: "150g cá", protein: 35, carbs: 15, fat: 25, tone: "bg-brand-50 text-brand-700", icon: "🌙" },
];

function formatNumber(value) {
  return Math.round(value).toLocaleString("vi-VN");
}

function getBmiStatus(bmi) {
  if (bmi < 18.5) return { label: "Thiếu cân", className: "bg-amber-50 text-amber-700" };
  if (bmi <= 24.9) return { label: "Bình thường", className: "bg-sky-50 text-sky-700" };
  if (bmi <= 29.9) return { label: "Thừa cân", className: "bg-orange-50 text-orange-700" };
  return { label: "Cần theo dõi", className: "bg-red-50 text-red-700" };
}

function calculateNutrition(form) {
  const weight = Math.max(Number(form.weight) || 65, 1);
  const height = Math.max(Number(form.height) || 170, 1);
  const age = Math.max(Number(form.age) || 25, 1);
  const goal = goalOptions.find((item) => item.value === form.goal) || goalOptions[1];
  const isMale = form.gender === "male";
  const bmi = weight / (height / 100) ** 2;
  const bmr = 10 * weight + 6.25 * height - 5 * age + (isMale ? 5 : -161);
  const tdee = bmr * (activityFactors[form.activity] || activityFactors.moderate);
  const targetCalories = Math.max(1200, Math.round(tdee + goal.adjustment));
  const bmiStatus = getBmiStatus(bmi);

  return {
    bmi: bmi.toFixed(1),
    bmiStatus,
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
    targetCalories,
    protein: Math.round((targetCalories * 0.3) / 4),
    carbs: Math.round((targetCalories * 0.5) / 4),
    fat: Math.round((targetCalories * 0.2) / 9),
  };
}

function TextField({ label, name, value, onChange, suffix }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold text-slate-500">{label}</span>
      <span className="relative block">
        <input
          type="number"
          name={name}
          value={value}
          onChange={onChange}
          className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 pr-12 text-sm text-slate-700 outline-none transition focus:border-brand-600 focus:ring-3 focus:ring-brand-600/10"
        />
        {suffix && <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[11px] font-semibold text-slate-400">{suffix}</span>}
      </span>
    </label>
  );
}

function NutritionForm({ form, onChange, onCalculate }) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5 flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-xl bg-brand-50 text-brand-700">
          <TrendUpIcon className="size-5" />
        </span>
        <div>
          <h2 className="text-base font-bold text-slate-900">Tính toán nhu cầu dinh dưỡng</h2>
          <p className="mt-1 text-xs text-slate-500">Nhập chỉ số cơ thể để tính calo mục tiêu.</p>
        </div>
      </div>

      <form className="space-y-5" onSubmit={(event) => event.preventDefault()}>
        <div>
          <span className="mb-2 block text-xs font-semibold text-slate-500">Giới tính</span>
          <div className="grid grid-cols-2 gap-3">
            {[
              ["male", "Nam"],
              ["female", "Nữ"],
            ].map(([value, label]) => (
              <label key={value} className={`flex h-11 cursor-pointer items-center justify-center rounded-xl border text-sm font-bold transition ${form.gender === value ? "border-brand-700 bg-brand-50 text-brand-700" : "border-slate-200 text-slate-600 hover:bg-slate-50"}`}>
                <input type="radio" name="gender" value={value} checked={form.gender === value} onChange={onChange} className="sr-only" />
                {label}
              </label>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <TextField label="Tuổi" name="age" value={form.age} onChange={onChange} />
          <TextField label="Chiều cao" name="height" value={form.height} onChange={onChange} suffix="cm" />
        </div>

        <TextField label="Cân nặng" name="weight" value={form.weight} onChange={onChange} suffix="kg" />

        <label className="block">
          <span className="mb-2 block text-xs font-semibold text-slate-500">Mức độ hoạt động</span>
          <select
            name="activity"
            value={form.activity}
            onChange={onChange}
            className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-brand-600 focus:ring-3 focus:ring-brand-600/10"
          >
            {activityOptions.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </label>

        <div>
          <span className="mb-2 block text-xs font-semibold text-slate-500">Mục tiêu</span>
          <div className="space-y-2">
            {goalOptions.map((option) => (
              <label key={option.value} className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border p-3 text-sm transition ${form.goal === option.value ? "border-brand-700 bg-brand-50 text-brand-800" : "border-slate-200 text-slate-600 hover:bg-slate-50"}`}>
                <span className="flex items-center gap-3">
                  <input type="radio" name="goal" value={option.value} checked={form.goal === option.value} onChange={onChange} className="text-brand-700 focus:ring-brand-700" />
                  <span>
                    <span className="block font-bold">{option.label}</span>
                    <span className="block text-[11px] text-slate-400">{option.detail}</span>
                  </span>
                </span>
                <span className="text-[11px] font-bold text-slate-400">{option.adjustment > 0 ? "+" : ""}{option.adjustment} kcal</span>
              </label>
            ))}
          </div>
        </div>

        <button type="button" onClick={onCalculate} className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-brand-800 px-4 text-xs font-bold text-white shadow-[0_6px_18px_rgb(7_81_41/18%)] transition hover:bg-brand-900">
          <span>Tính toán kết quả</span>
          <TrendUpIcon className="size-4" />
        </button>
      </form>
    </section>
  );
}

function MetricCards({ result }) {
  const cards = [
    { label: "BMI", value: result.bmi, unit: "", tag: result.bmiStatus.label, tagClassName: result.bmiStatus.className, icon: HeartIcon },
    { label: "BMR", value: formatNumber(result.bmr), unit: "kcal/ngày", icon: FireIcon },
    { label: "TDEE", value: formatNumber(result.tdee), unit: "kcal/ngày", icon: TrendUpIcon },
    { label: "Mục tiêu calo", value: formatNumber(result.targetCalories), unit: "kcal/ngày", icon: SparkleIcon, featured: true },
  ];

  return (
    <section className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <article key={card.label} className={`rounded-3xl border p-4 shadow-sm ${card.featured ? "border-brand-700 bg-brand-800 text-white ring-4 ring-brand-800/10" : "border-slate-200 bg-white text-slate-900"}`}>
            <div className="flex items-center justify-between gap-3">
              <p className={`text-[10px] font-bold uppercase tracking-[0.12em] ${card.featured ? "text-white/70" : "text-slate-400"}`}>{card.label}</p>
              <Icon className={`size-4 ${card.featured ? "text-white/80" : "text-brand-700"}`} />
            </div>
            <div className="mt-2 flex flex-wrap items-end gap-2">
              <span className="text-2xl font-extrabold tracking-[-0.04em]">{card.value}</span>
              {card.unit && <span className={`mb-1 text-[10px] ${card.featured ? "text-white/70" : "text-slate-400"}`}>{card.unit}</span>}
              {card.tag && <span className={`mb-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${card.tagClassName}`}>{card.tag}</span>}
            </div>
          </article>
        );
      })}
    </section>
  );
}

function MacroDonut({ result }) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="mb-5 text-base font-bold text-slate-900">Tỷ lệ dinh dưỡng</h2>
      <div className="relative mx-auto size-44">
        <svg className="size-full -rotate-90" viewBox="0 0 36 36">
          <circle cx="18" cy="18" r="16" fill="transparent" stroke="#e5e7eb" strokeWidth="3" />
          <circle cx="18" cy="18" r="16" fill="transparent" stroke="#075129" strokeDasharray="30 100" strokeWidth="3" />
          <circle cx="18" cy="18" r="16" fill="transparent" stroke="#9a4f00" strokeDasharray="50 100" strokeDashoffset="-30" strokeWidth="3" />
          <circle cx="18" cy="18" r="16" fill="transparent" stroke="#4c616c" strokeDasharray="20 100" strokeDashoffset="-80" strokeWidth="3" />
        </svg>
        <div className="absolute inset-0 grid place-items-center text-center">
          <div>
            <p className="text-2xl font-bold text-brand-700">{formatNumber(result.targetCalories)}</p>
            <p className="text-[10px] font-semibold text-slate-400">Kcal</p>
          </div>
        </div>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-2 text-center">
        <MacroLegend color="bg-brand-700" label="Protein" value={`${result.protein}g`} />
        <MacroLegend color="bg-amber-700" label="Carbs" value={`${result.carbs}g`} />
        <MacroLegend color="bg-slate-600" label="Fats" value={`${result.fat}g`} />
      </div>
    </section>
  );
}

function MacroLegend({ color, label, value }) {
  return (
    <div>
      <span className={`mx-auto mb-1 block size-2 rounded-full ${color}`} />
      <p className="text-[10px] text-slate-400">{label}</p>
      <p className="text-sm font-bold text-slate-800">{value}</p>
    </div>
  );
}

function MealSuggestions({ targetCalories }) {
  const ratio = targetCalories / 1850;

  return (
    <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm md:col-span-2">
      <div className="flex items-center justify-between border-b border-slate-100 p-5">
        <div>
          <h2 className="text-base font-bold text-slate-900">Gợi ý thực đơn hằng ngày</h2>
          <p className="mt-1 text-[11px] text-slate-400">Tự điều chỉnh theo mục tiêu calo hiện tại.</p>
        </div>
        <button type="button" className="inline-flex items-center gap-2 text-xs font-bold text-brand-700 hover:underline">
          Đổi thực đơn
        </button>
      </div>
      <div className="divide-y divide-slate-100">
        {mealTemplates.map((meal) => (
          <article key={meal.meal} className="p-4 transition hover:bg-slate-50">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <span className={`grid size-11 shrink-0 place-items-center rounded-xl ${meal.tone}`}>
                  {meal.icon}
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">{meal.meal}</p>
                  <h3 className="mt-1 text-sm font-bold text-slate-900">{meal.name}</h3>
                </div>
              </div>
              <strong className="shrink-0 text-sm text-brand-700">{formatNumber(meal.baseKcal * ratio)} Kcal</strong>
            </div>
            <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 pl-14 text-[11px] text-slate-500">
              <span>Khẩu phần: {meal.portion}</span>
              <span>P: {Math.round(meal.protein * ratio)}g</span>
              <span>C: {Math.round(meal.carbs * ratio)}g</span>
              <span>F: {Math.round(meal.fat * ratio)}g</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function HealthTip() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-brand-100 bg-brand-50 p-5 text-brand-900">
      <div className="relative z-10">
        <h2 className="text-base font-bold">Mẹo ăn uống</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">Uống đủ 2-3 lít nước mỗi ngày và ưu tiên thực phẩm nguyên bản để tối ưu hóa trao đổi chất.</p>
      </div>
      <span className="pointer-events-none absolute -bottom-8 -right-5 text-[110px] font-black leading-none text-brand-700/10">H₂O</span>
    </section>
  );
}

export default function MemberNutritionPage() {
  const session = getSession();
  const [calculatedAt, setCalculatedAt] = useState("Tự động cập nhật theo dữ liệu nhập");
  const [form, setForm] = useState({
    gender: "male",
    age: "25",
    height: "170",
    weight: "65",
    activity: "moderate",
    goal: "maintain",
  });

  const result = useMemo(() => calculateNutrition(form), [form]);

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function handleCalculate() {
    const time = new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
    setCalculatedAt(`Đã tính lúc ${time}`);
  }

  return (
    <MemberLayout activeKey="nutrition">
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-700">Công cụ hội viên</p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-[-0.05em] text-slate-900 sm:text-4xl">Lập kế hoạch dinh dưỡng & Calo</h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-500">Tính BMI, BMR, TDEE, mục tiêu calo và macro dựa trên chỉ số cơ thể của bạn.</p>
        </div>
        <div className="rounded-2xl border border-brand-100 bg-brand-50 px-4 py-3 text-xs font-semibold text-brand-800">
          {calculatedAt}
        </div>
      </div>

      <section className="grid gap-5 xl:grid-cols-12">
        <div className="space-y-5 xl:col-span-4">
          <NutritionForm form={form} onChange={updateField} onCalculate={handleCalculate} />
          <HealthTip />
        </div>

        <div className="space-y-5 xl:col-span-8">
          <MetricCards result={result} />
          <div className="grid gap-5 md:grid-cols-3">
            <MacroDonut result={result} />
            <MealSuggestions targetCalories={result.targetCalories} />
          </div>
        </div>
      </section>
    </MemberLayout>
  );
}
