import { useMemo, useState } from "react";
import { Link, useParams } from "react-router";
import { Icon, Sidebar, Topbar } from "./AdminPage";

const member = {
  name: "Nguyễn Minh Anh",
  code: "HV000128",
  tier: "Hội viên Platinum",
};

const meals = [
  { meal: "Bữa sáng", name: "Yến mạch qua đêm với trái cây", kcal: 420, portion: "1 bát", protein: 15, carbs: 65, fat: 8, tone: "amber" },
  { meal: "Bữa trưa", name: "Ức gà áp chảo & Gạo lứt", kcal: 580, portion: "200g gà", protein: 45, carbs: 50, fat: 12, tone: "sky" },
  { meal: "Bữa phụ", name: "Hạnh nhân & Sữa chua Hy Lạp", kcal: 250, portion: "30g hạt", protein: 18, carbs: 12, fat: 15, tone: "slate" },
  { meal: "Bữa tối", name: "Phi lê cá hồi hấp & Bông cải", kcal: 600, portion: "150g cá", protein: 35, carbs: 15, fat: 25, tone: "brand" },
];

const activityFactors = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  very_active: 1.9,
};

const goalAdjustments = {
  lose: -300,
  maintain: 0,
  gain: 300,
};

const mealTones = {
  amber: "bg-amber-50 text-amber-700",
  sky: "bg-sky-50 text-sky-700",
  slate: "bg-slate-100 text-slate-600",
  brand: "bg-brand-50 text-brand-700",
};

function NutritionForm({ form, setForm, onCalculate }) {
  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_1px_3px_rgb(15_23_42/3%)] sm:p-6">
      <div className="mb-5 flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-xl bg-brand-50 text-brand-700">
          <Icon name="report" className="size-5" />
        </span>
        <h2 className="text-base font-bold text-slate-900">Tính toán nhu cầu dinh dưỡng</h2>
      </div>

      <form className="space-y-5">
        <div>
          <label className="mb-2 block text-xs font-semibold text-slate-500">Giới tính</label>
          <div className="grid grid-cols-2 gap-3">
            {[
              ["male", "Nam"],
              ["female", "Nữ"],
            ].map(([value, label]) => (
              <label key={value} className={`flex h-11 cursor-pointer items-center justify-center rounded-xl border text-sm font-bold transition ${form.gender === value ? "border-brand-700 bg-brand-50 text-brand-700" : "border-slate-200 text-slate-600 hover:bg-slate-50"}`}>
                <input type="radio" name="gender" value={value} checked={form.gender === value} onChange={updateField} className="sr-only" />
                {label}
              </label>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <TextField label="Tuổi" name="age" value={form.age} onChange={updateField} />
          <TextField label="Chiều cao (cm)" name="height" value={form.height} onChange={updateField} />
        </div>

        <TextField label="Cân nặng (kg)" name="weight" value={form.weight} onChange={updateField} />

        <div>
          <label className="mb-2 block text-xs font-semibold text-slate-500">Mức độ hoạt động</label>
          <select name="activity" value={form.activity} onChange={updateField} className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-brand-600 focus:ring-3 focus:ring-brand-600/10">
            <option value="sedentary">Ít vận động (văn phòng)</option>
            <option value="light">Vận động nhẹ (1-3 ngày/tuần)</option>
            <option value="moderate">Vừa (3-5 ngày/tuần)</option>
            <option value="active">Năng động (6-7 ngày/tuần)</option>
            <option value="very_active">Rất năng động (vận động viên)</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-xs font-semibold text-slate-500">Mục tiêu</label>
          <div className="space-y-2">
            {[
              ["lose", "Giảm cân (Calorie Deficit)"],
              ["maintain", "Duy trì (Maintenance)"],
              ["gain", "Tăng cân (Calorie Surplus)"],
            ].map(([value, label]) => (
              <label key={value} className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 text-sm transition ${form.goal === value ? "border-brand-700 bg-brand-50 text-brand-800" : "border-slate-200 text-slate-600 hover:bg-slate-50"}`}>
                <input type="radio" name="goal" value={value} checked={form.goal === value} onChange={updateField} className="text-brand-700 focus:ring-brand-700" />
                {label}
              </label>
            ))}
          </div>
        </div>

        <button type="button" onClick={onCalculate} className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-brand-800 px-4 text-xs font-bold text-white shadow-[0_6px_18px_rgb(7_81_41/18%)] transition hover:bg-brand-900">
          <span>Tính toán kết quả</span>
          <Icon name="trend" className="size-4" />
        </button>
      </form>
    </section>
  );
}

function TextField({ label, name, value, onChange }) {
  return (
    <div>
      <label className="mb-2 block text-xs font-semibold text-slate-500">{label}</label>
      <input type="number" name={name} value={value} onChange={onChange} className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-brand-600 focus:ring-3 focus:ring-brand-600/10" />
    </div>
  );
}

function HealthTip() {
  return (
    <section className="relative overflow-hidden rounded-2xl border border-brand-100 bg-brand-50 p-5 text-brand-900">
      <div className="relative z-10">
        <h2 className="text-base font-bold">Mẹo ăn uống</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">Uống đủ 2-3 lít nước mỗi ngày và ưu tiên thực phẩm nguyên bản để tối ưu hóa quá trình trao đổi chất.</p>
      </div>
      <span className="pointer-events-none absolute -bottom-8 -right-5 text-[110px] font-black leading-none text-brand-700/10">H₂O</span>
    </section>
  );
}

function MetricCards({ result }) {
  const cards = [
    { label: "BMI", value: result.bmi, unit: "", tag: result.bmiStatus },
    { label: "BMR", value: result.bmr.toLocaleString("vi-VN"), unit: "kcal/ngày" },
    { label: "TDEE", value: result.tdee.toLocaleString("vi-VN"), unit: "kcal/ngày" },
    { label: "Mục tiêu calo", value: result.targetCalories.toLocaleString("vi-VN"), unit: "kcal/ngày", featured: true },
  ];

  return (
    <section className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {cards.map((card) => (
        <article key={card.label} className={`rounded-2xl border p-4 shadow-[0_1px_3px_rgb(15_23_42/3%)] ${card.featured ? "border-brand-700 bg-brand-800 text-white ring-4 ring-brand-800/10" : "border-slate-200 bg-white text-slate-900"}`}>
          <p className={`text-[10px] font-bold uppercase tracking-[0.12em] ${card.featured ? "text-white/70" : "text-slate-400"}`}>{card.label}</p>
          <div className="mt-2 flex flex-wrap items-end gap-2">
            <span className="text-2xl font-bold tracking-[-0.04em]">{card.value}</span>
            {card.unit && <span className={`mb-1 text-[10px] ${card.featured ? "text-white/70" : "text-slate-400"}`}>{card.unit}</span>}
            {card.tag && <span className="mb-1 rounded-full bg-sky-50 px-2 py-0.5 text-[10px] font-bold text-sky-700">{card.tag}</span>}
          </div>
        </article>
      ))}
    </section>
  );
}

function MacroDonut({ result }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_1px_3px_rgb(15_23_42/3%)]">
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
            <p className="text-2xl font-bold text-brand-700">{result.targetCalories.toLocaleString("vi-VN")}</p>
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

function MealSuggestions() {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_1px_3px_rgb(15_23_42/3%)] md:col-span-2">
      <div className="flex items-center justify-between border-b border-slate-100 p-5">
        <div>
          <h2 className="text-base font-bold text-slate-900">Gợi ý thực đơn hằng ngày</h2>
          <p className="mt-1 text-[11px] text-slate-400">Mẫu thực đơn theo mục tiêu calo hiện tại</p>
        </div>
        <button type="button" className="inline-flex items-center gap-2 text-xs font-bold text-brand-700 hover:underline">
          <Icon name="renew" className="size-4" />
          Đổi thực đơn
        </button>
      </div>
      <div className="divide-y divide-slate-100">
        {meals.map((meal) => (
          <article key={meal.meal} className="p-4 transition hover:bg-slate-50">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <span className={`grid size-11 shrink-0 place-items-center rounded-xl ${mealTones[meal.tone]}`}>
                  <Icon name="success" className="size-5" />
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">{meal.meal}</p>
                  <h3 className="mt-1 text-sm font-bold text-slate-900">{meal.name}</h3>
                </div>
              </div>
              <strong className="shrink-0 text-sm text-brand-700">{meal.kcal} Kcal</strong>
            </div>
            <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 pl-14 text-[11px] text-slate-500">
              <span>Khẩu phần: {meal.portion}</span>
              <span>P: {meal.protein}g</span>
              <span>C: {meal.carbs}g</span>
              <span>F: {meal.fat}g</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function calculateNutrition(form) {
  const weight = Number(form.weight) || 65;
  const height = Number(form.height) || 170;
  const age = Number(form.age) || 25;
  const isMale = form.gender === "male";
  const bmi = weight / ((height / 100) ** 2);
  const bmr = Math.round(10 * weight + 6.25 * height - 5 * age + (isMale ? 5 : -161));
  const tdee = Math.round(bmr * activityFactors[form.activity]);
  const targetCalories = Math.max(1200, tdee + goalAdjustments[form.goal]);

  return {
    bmi: bmi.toFixed(1),
    bmiStatus: bmi < 18.5 ? "Thiếu cân" : bmi <= 24.9 ? "Bình thường" : "Cần theo dõi",
    bmr,
    tdee,
    targetCalories,
    protein: Math.round((targetCalories * 0.3) / 4),
    carbs: Math.round((targetCalories * 0.5) / 4),
    fat: Math.round((targetCalories * 0.2) / 9),
  };
}

export default function AdminMemberNutritionPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { memberId } = useParams();
  const displayCode = memberId ? decodeURIComponent(memberId) : member.code;
  const [form, setForm] = useState({
    gender: "male",
    age: "25",
    height: "170",
    weight: "65",
    activity: "moderate",
    goal: "maintain",
  });
  const [result, setResult] = useState(() => calculateNutrition({
    gender: "male",
    age: "25",
    height: "170",
    weight: "65",
    activity: "moderate",
    goal: "maintain",
  }));

  return (
    <div className="min-h-screen bg-[#f6f8f6] text-slate-900">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} activeSection="members" />
      <div className="flex min-h-screen flex-col lg:ml-[272px]">
        <Topbar onMenuOpen={() => setSidebarOpen(true)} />

        <main className="flex-1 p-4 sm:p-6 xl:p-8">
          <div className="mx-auto max-w-[1500px]">
            <div className="mb-6">
              <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-slate-400">
                <Link to="/admin/members" className="font-semibold text-slate-500 no-underline hover:text-brand-700">Hội viên</Link>
                <Icon name="chevronRight" className="size-4" />
                <Link to={`/admin/members/${encodeURIComponent(displayCode)}`} className="font-semibold text-slate-500 no-underline hover:text-brand-700">{displayCode}</Link>
                <Icon name="chevronRight" className="size-4" />
                <span className="font-bold text-slate-800">Dinh dưỡng & Calo</span>
              </div>
              <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-brand-700">{member.name} · {member.tier}</p>
              <h1 className="mt-1 text-2xl font-bold tracking-[-0.04em] text-slate-900 sm:text-3xl">Lập kế hoạch dinh dưỡng & Calo</h1>
              <p className="mt-2 text-xs text-slate-500 sm:text-sm">Công cụ tối ưu hóa chế độ ăn uống cá nhân hóa cho hội viên dựa trên các chỉ số cơ thể.</p>
            </div>

            <section className="grid gap-5 xl:grid-cols-12">
              <div className="space-y-5 xl:col-span-4">
                <NutritionForm form={form} setForm={setForm} onCalculate={() => setResult(calculateNutrition(form))} />
                <HealthTip />
              </div>

              <div className="space-y-5 xl:col-span-8">
                <MetricCards result={result} />
                <div className="grid gap-5 md:grid-cols-3">
                  <MacroDonut result={result} />
                  <MealSuggestions />
                </div>
              </div>
            </section>
          </div>
        </main>

        <footer className="flex flex-col items-start justify-between gap-2 border-t border-slate-200 bg-white px-6 py-4 text-[10px] text-slate-400 sm:flex-row sm:items-center">
          <div>
            <p>© 2026 GYM PRO Vietnam · Phiên bản 2.1.0</p>
            <p className="mt-1 text-red-500">Lưu ý: Gợi ý dinh dưỡng chỉ mang tính tham khảo, không thay thế chẩn đoán y khoa chuyên sâu.</p>
          </div>
          <div className="flex gap-5">
            <a href="#">Điều khoản</a>
            <a href="#">Chính sách bảo mật</a>
            <a href="#">Hỗ trợ kỹ thuật</a>
          </div>
        </footer>
      </div>
    </div>
  );
}
