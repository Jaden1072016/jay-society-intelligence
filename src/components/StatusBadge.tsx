import type { Status } from "@/lib/site";

const styles: Record<Status, { label: string; cls: string; dot: string }> = {
  available: {
    label: "Available now",
    cls: "border-live/30 bg-live-deep/30 text-live",
    dot: "bg-live",
  },
  development: {
    label: "In development",
    cls: "border-plan/30 bg-plan-deep/40 text-plan",
    dot: "bg-plan",
  },
  planned: {
    label: "Planned",
    cls: "border-line-strong bg-panel-2 text-soft",
    dot: "bg-muted",
  },
};

export function StatusBadge({ status }: { status: Status }) {
  const s = styles[status];
  return (
    <span
      className={`inline-flex shrink-0 self-start items-center gap-1.5 sm:self-auto rounded-full border px-2.5 py-0.5 text-xs font-medium ${s.cls}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} aria-hidden="true" />
      {s.label}
    </span>
  );
}
