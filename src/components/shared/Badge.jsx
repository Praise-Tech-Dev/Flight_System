
export default function Badge({
  children,
  variant = "default",
  className = "",
}) {
  const baseStyles =
    "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium border";

  const variants = {
    success: "bg-emerald-100 text-emerald-700 border-emerald-200",

    warning: "bg-amber-100 text-amber-700 border-amber-200",

    danger: "bg-red-100 text-red-700 border-red-200",

    info: "bg-blue-100 text-blue-700 border-blue-200",

    default: "bg-slate-100 text-slate-700 border-slate-200",
  };

  return (
    <span className={`${baseStyles} ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
