import Button from "../shared/Button";

export default function Card({
  title,
  subtitle,
  icon,
  children,
  actionLabel,
  onAction,
  className = "",
}) {
  return (
    <div
      className={`
        bg-white
        rounded-xl
        border
        border-slate-200
        shadow-sm
        p-6
        transition-all
        duration-200
        hover:shadow-md
        ${className}
      `}
    >
      {(title || subtitle || icon || actionLabel) && (
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            {icon && (
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                {icon}
              </div>
            )}

            <div>
              {title && (
                <h3 className="text-lg font-semibold text-slate-900">
                  {title}
                </h3>
              )}

              {subtitle && (
                <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
              )}
            </div>
          </div>

          {actionLabel && (
            <Button variant="secondary" size="sm" onClick={onAction}>
              {actionLabel}
            </Button>
          )}
        </div>
      )}

      {children}
    </div>
  );
}
