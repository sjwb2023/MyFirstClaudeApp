import { useEffect, useState, useCallback } from "react";
import { Plus, LayoutGrid, AlertCircle } from "lucide-react";
import { api } from "./api";
import type { Task, Priority, TaskCreate, TaskUpdate } from "./api";
import { Column } from "./components/Column";
import { TaskForm } from "./components/TaskForm";

const COLUMNS = [
  { status: "todo" as const, label: "To Do", color: "bg-slate-400" },
  { status: "in_progress" as const, label: "In Progress", color: "bg-blue-500" },
  { status: "done" as const, label: "Done", color: "bg-emerald-500" },
];

const PRIORITY_FILTERS: { label: string; value: Priority | "all" }[] = [
  { label: "All priorities", value: "all" },
  { label: "High", value: "high" },
  { label: "Medium", value: "medium" },
  { label: "Low", value: "low" },
];

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [priorityFilter, setPriorityFilter] = useState<Priority | "all">("all");

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.list(priorityFilter !== "all" ? { priority: priorityFilter } : {});
      setTasks(data);
    } catch {
      setError("Could not reach the API. Is the backend running?");
    } finally {
      setLoading(false);
    }
  }, [priorityFilter]);

  useEffect(() => { load(); }, [load]);

  function handleUpdated(updated: Task) {
    setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
  }

  function handleDeleted(id: number) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  async function handleCreate(data: TaskCreate | TaskUpdate) {
    const task = await api.create(data as TaskCreate);
    setTasks((prev) => [task, ...prev]);
  }

  const byStatus = (status: typeof COLUMNS[number]["status"]) =>
    tasks.filter((t) => t.status === status);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <LayoutGrid size={22} className="text-indigo-600" />
            <h1 className="text-xl font-bold text-slate-900">Task Board</h1>
          </div>

          <div className="flex items-center gap-3">
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value as Priority | "all")}
              className="border border-slate-200 rounded-lg px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {PRIORITY_FILTERS.map((f) => (
                <option key={f.value} value={f.value}>{f.label}</option>
              ))}
            </select>

            <button
              onClick={() => setCreating(true)}
              className="flex items-center gap-1.5 bg-indigo-600 text-white px-4 py-1.5 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
            >
              <Plus size={16} /> New task
            </button>
          </div>
        </div>
      </header>

      {/* Board */}
      <main className="flex-1 px-6 py-8">
        <div className="max-w-6xl mx-auto">
          {error ? (
            <div className="flex items-center gap-3 bg-red-50 border border-red-200 rounded-xl px-5 py-4 text-red-700">
              <AlertCircle size={20} className="shrink-0" />
              <p className="text-sm">{error}</p>
              <button onClick={load} className="ml-auto text-sm font-medium underline hover:no-underline">
                Retry
              </button>
            </div>
          ) : loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row gap-6 items-start">
              {COLUMNS.map((col) => (
                <Column
                  key={col.status}
                  {...col}
                  tasks={byStatus(col.status)}
                  onUpdated={handleUpdated}
                  onDeleted={handleDeleted}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      {creating && (
        <TaskForm onSubmit={handleCreate} onClose={() => setCreating(false)} />
      )}
    </div>
  );
}

export default App;
