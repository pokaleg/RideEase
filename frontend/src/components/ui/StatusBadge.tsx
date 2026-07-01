interface StatusBadgeProps {
  status: string;
}

const statusStyles: Record<string, string> = {
  // Booking statuses
  confirmed: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
  "not confirmed": "bg-amber-500/10 text-amber-400 border border-amber-500/20",
  pending: "bg-amber-500/10 text-amber-400 border border-amber-500/20",
  cancelled: "bg-red-500/10 text-red-400 border border-red-500/20",
  canceled: "bg-red-500/10 text-red-400 border border-red-500/20",
  // Vehicle statuses
  available: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
  "not available": "bg-red-500/10 text-red-400 border border-red-500/20",
  unavailable: "bg-red-500/10 text-red-400 border border-red-500/20",
  // Transaction statuses
  completed: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
  "refund in progress": "bg-violet-500/10 text-violet-400 border border-violet-500/20",
  // User roles
  admin: "bg-primary/10 text-primary border border-primary/20",
  customer: "bg-accent/10 text-accent border border-accent/20",
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  const key = (status || "").toLowerCase();
  const style = statusStyles[key] ?? "bg-white/5 text-slate-400 border border-white/10";

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${style}`}>
      {status}
    </span>
  );
}
