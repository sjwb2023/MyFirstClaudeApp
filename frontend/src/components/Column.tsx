import type { Task } from "../api";
import type { Status } from "../api";
import { TaskCard } from "./TaskCard";

interface Props {
  status: Status;
  label: string;
  color: string;
  tasks: Task[];
  onUpdated: (task: Task) => void;
  onDeleted: (id: number) => void;
}

export function Column({ label, color, tasks, onUpdated, onDeleted }: Props) {
  return (
    <div className="flex flex-col min-w-[280px] w-full sm:w-80">
      <div className="flex items-center gap-2 mb-3">
        <span className={`w-2.5 h-2.5 rounded-full ${color}`} />
        <h2 className="font-semibold text-slate-700 text-sm">{label}</h2>
        <span className="ml-auto text-xs font-medium bg-slate-200 text-slate-600 rounded-full px-2 py-0.5">
          {tasks.length}
        </span>
      </div>

      <div className="flex flex-col gap-2.5">
        {tasks.length === 0 ? (
          <p className="text-center text-xs text-slate-400 py-8 border-2 border-dashed border-slate-200 rounded-xl">
            No tasks
          </p>
        ) : (
          tasks.map((t) => (
            <TaskCard key={t.id} task={t} onUpdated={onUpdated} onDeleted={onDeleted} />
          ))
        )}
      </div>
    </div>
  );
}
