import { STATUSES, niceDate, toKey, type Status, type Task } from "@/lib/tasks";
const badge = { High: "bg-rose-100 text-rose-700", Medium: "bg-amber-100 text-amber-800", Low: "bg-emerald-100 text-emerald-700" };
type Props = { task: Task; onStatus: (id: string, s: Status) => void; onDelete: (id: string) => void };
export default function TaskCard({ task, onStatus, onDelete }: Props) {
  const done = task.status === "Completed";
  const late = !done && task.dueDate < toKey(new Date());
  return (
    <article className="rounded-2xl border border-mist bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:border-lav hover:shadow-lg hover:shadow-lav/15">
      <div className="flex items-center justify-between gap-2">
        <span className="truncate rounded-md bg-mist px-2 py-1 text-xs font-semibold">{task.subject}</span>
        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${badge[task.priority]}`}>{task.priority}</span>
      </div>
      <h3 className={`mt-3 break-words font-semibold ${done ? "text-navy/50 line-through" : ""}`}>{task.title}</h3>
      <p className={`mt-1 text-xs ${late ? "font-semibold text-rose-600" : "text-navy/60"}`}>
        {late ? "Overdue: " : "Due "}{niceDate(task.dueDate)}
      </p>
      <div className="mt-3 flex gap-2">
        <select aria-label={`Status of ${task.title}`} className="field !py-1.5" value={task.status}
          onChange={(e) => onStatus(task.id, e.target.value as Status)}>
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
        <button onClick={() => onDelete(task.id)} className="rounded-xl px-3 text-xs font-semibold text-rose-600 hover:bg-rose-50">Delete</button>
      </div>
    </article>
  );
}
