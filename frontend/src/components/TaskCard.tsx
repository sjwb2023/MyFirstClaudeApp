import { useState } from "react";
import { Pencil, Trash2, ChevronRight } from "lucide-react";
import type { Task, TaskUpdate } from "../api";
import { api } from "../api";
import { PriorityBadge } from "./Badge";
import { TaskForm } from "./TaskForm";

interface Props {
  task: Task;
  onUpdated: (task: Task) => void;
  onDeleted: (id: number) => void;
}

export function TaskCard({ task, onUpdated, onDeleted }: Props) {
  const [editing, setEditing] = useState(false);
  const [advancing, setAdvancing] = useState(false);

  const nextStatus = task.status === "todo" ? "in_progress" : task.status === "in_progress" ? "done" : null;
  const nextLabel = nextStatus === "in_progress" ? "Start" : nextStatus === "done" ? "Complete" : null;

  async function handleAdvance() {
    if (!nextStatus) return;
    setAdvancing(true);
    try {
      const updated = await api.update(task.id, { status: nextStatus });
      onUpdated(updated);
    } finally {
      setAdvancing(false);
    }
  }

  async function handleDelete() {
    if (!confirm(`Delete "${task.title}"?`)) return;
    await api.delete(task.id);
    onDeleted(task.id);
  }

  async function handleUpdate(data: TaskUpdate) {
    const updated = await api.update(task.id, data);
    onUpdated(updated);
  }

  const priorityBorder =
    task.priority === "high"
      ? "border-l-red-400"
      : task.priority === "medium"
      ? "border-l-amber-400"
      : "border-l-slate-300";

  return (
    <>
      <div className={`bg-white rounded-xl border border-slate-200 border-l-4 ${priorityBorder} p-4 shadow-sm hover:shadow-md transition-shadow`}>
        <div className="flex items-start justify-between gap-2">
          <p className={`text-sm font-medium leading-snug flex-1 ${task.status === "done" ? "line-through text-slate-400" : "text-slate-800"}`}>
            {task.title}
          </p>
          <div className="flex items-center gap-1 shrink-0 ml-1">
            <button
              onClick={() => setEditing(true)}
              className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
              title="Edit"
            >
              <Pencil size={14} />
            </button>
            <button
              onClick={handleDelete}
              className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              title="Delete"
            >
              <Trash2 size={14} />
            </button>
          </div>
        </div>

        {task.description && (
          <p className="mt-1.5 text-xs text-slate-500 leading-relaxed line-clamp-2">{task.description}</p>
        )}

        <div className="mt-3 flex items-center justify-between">
          <PriorityBadge priority={task.priority} />
          {nextLabel && (
            <button
              onClick={handleAdvance}
              disabled={advancing}
              className="flex items-center gap-0.5 text-xs font-medium text-indigo-600 hover:text-indigo-800 disabled:opacity-50 transition-colors"
            >
              {nextLabel} <ChevronRight size={13} />
            </button>
          )}
        </div>
      </div>

      {editing && (
        <TaskForm
          initial={task}
          onSubmit={handleUpdate}
          onClose={() => setEditing(false)}
        />
      )}
    </>
  );
}
