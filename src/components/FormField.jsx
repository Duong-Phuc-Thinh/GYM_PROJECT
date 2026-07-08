export default function FormField({ id, label, icon: Icon, trailing, className = "", ...inputProps }) {
  return (
    <div className={className}>
      <label className="auth-label" htmlFor={id}>{label}</label>
      <div className="relative">
        {Icon && (
          <Icon className="pointer-events-none absolute left-3.5 top-1/2 size-[18px] -translate-y-1/2 text-slate-400" />
        )}
        <input
          id={id}
          className={`auth-input ${Icon ? "auth-input-with-icon" : ""} ${trailing ? "pr-11" : ""}`}
          {...inputProps}
        />
        {trailing}
      </div>
    </div>
  );
}
