import Card from "../shared/Card";

export default function SummaryCard({
  title,
  value,
  description,
  icon: Icon,
  color = "bg-primary",
}) {
  return (
    <Card className="p-5 hover:-translate-y-0.5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>

          <h3 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">{value}</h3>

          {description && (
            <p className="mt-2 text-xs text-slate-500">{description}</p>
          )}
        </div>

        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${color} text-white`}
        >
          {Icon && <Icon size={24} />}
        </div>
      </div>
    </Card>
  );
}
