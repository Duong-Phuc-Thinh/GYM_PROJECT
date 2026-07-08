import { Link } from "react-router";
import { DumbbellIcon } from "./Icons";

export default function Brand({ light = false, centered = false }) {
  return (
    <Link
      to="/login"
      className={`inline-flex w-fit items-center gap-3 no-underline ${centered ? "flex-col" : ""} ${light ? "text-white" : "text-brand-800"}`}
      aria-label="GYM PRO - Trang đăng nhập"
    >
      <span
        className={`grid place-items-center ${centered ? "size-16 rounded-2xl" : "size-10 rounded-xl"} ${light ? "bg-brand-100 text-brand-900" : "bg-brand-800 text-white"}`}
      >
        <DumbbellIcon className={centered ? "size-8" : "size-6"} />
      </span>
      <span className={`${centered ? "text-2xl" : "text-xl"} font-extrabold tracking-[-0.035em]`}>GYM PRO</span>
    </Link>
  );
}
