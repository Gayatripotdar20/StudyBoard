"use client";
import { useState, type FormEvent } from "react";
import { PRIORITIES, type Priority, type Task } from "@/lib/tasks";
type Props = { onAdd: (t: Omit<Task, "id" | "status">) => void; onClose: () => void };
export default function TaskForm({ onAdd, onClose }: Props) {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState<Priority>("Medium");
  function submit(e: FormEvent) {
    e.preventDefault();
    if (!title.trim() || !subject.trim() || !dueDate) return;
    onAdd({ title: title.trim(), subject: subject.trim(), dueDate, priority });
  }
  return (
    <div className="fixed inset-0 z-30 grid place-items-center overflow-y-auto bg-navy/40 p-4" onKeyDown={(e) => e.key === "Escape" && onClose()}>
      <form onSubmit={submit} role="dialog" aria-modal="true" aria-label="Add assignment" className="w-full max-w-md space-y-4 rounded-3xl bg-paper p-6 shadow-2xl">
        <h2 className="text-2xl">Add assignment</h2>
        <label className="block text-sm font-semibold">Title
          <input autoFocus required pattern=".*\S.*" className="field mt-1" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Physics lab report" />
        </label>
        <label className="block text-sm font-semibold">Subject
          <input required pattern=".*\S.*" className="field mt-1" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Physics" />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="text-sm font-semibold">Due date
            <input type="date" required className="field mt-1" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
          </label>
          <label className="text-sm font-semibold">Priority
            <select className="field mt-1" value={priority} onChange={(e) => setPriority(e.target.value as Priority)}>
              {PRIORITIES.map((p) => <option key={p}>{p}</option>)}
            </select>
          </label>
        </div>
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="px-4 text-sm font-semibold">Cancel</button>
          <button type="submit" className="btn">Add assignment</button>
        </div>
      </form>
    </div>
  );
}
