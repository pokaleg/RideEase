import { LucideIcon } from "lucide-react";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export default function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-4">
      <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
        <Icon className="w-10 h-10 text-slate-500" />
      </div>
      <div className="text-center">
        <h3 className="text-white font-semibold text-lg">{title}</h3>
        {description && <p className="text-slate-400 text-sm mt-1">{description}</p>}
      </div>
      {action && action}
    </div>
  );
}
