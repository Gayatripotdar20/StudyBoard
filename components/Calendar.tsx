"use client";
import { useState } from "react";
import { niceDate, toKey, type Task } from "@/lib/tasks";
export default function Calendar({ tasks }: { tasks: Task[] }) {
  const [month, setMonth] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  const [picked, setPicked] = useState(toKey(new Date()));
  const y = month.getFullYear(), m = month.getMonth();
  const days = new Date(y, m + 1, 0).getDate();
  const due = tasks.filter((t) => t.dueDate === picked);
  return (
    <section className="max-w-2xl rounded-3xl border border-mist bg-white p-4 sm:p-6">
      <div className="mb-4 flex items-center justify-between">
        <button className="btn" onClick={() => setMonth(new Date(y, m - 1, 1))} aria-label="Previous month">‹</button>
        <h2 className="text-xl">{month.toLocaleDateString("en-GB", { month: "long", year: "numeric" })}</h2>
        <button className="btn" onClick={() => setMonth(new Date(y, m + 1, 1))} aria-label="Next month">›</button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-sm">
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => <b key={d} className="text-xs text-navy/50">{d}</b>)}
        {Array.from({ length: month.getDay() }, (_, i) => <span key={"x" + i} />)}
        {Array.from({ length: days }, (_, i) => {
          const key = toKey(new Date(y, m, i + 1));
          const has = tasks.some((t) => t.dueDate === key);
          return (
            <button key={key} onClick={() => setPicked(key)} aria-label={niceDate(key) + (has ? ", has assignments" : "")}
              className={`aspect-square rounded-xl ${picked === key ? "bg-navy text-white" : has ? "bg-mist font-bold" : "hover:bg-mist"}`}>
              {i + 1}{has && <span className="mx-auto block h-1.5 w-1.5 rounded-full bg-lav" />}
            </button>
          );
        })}
      </div>
      <h3 className="mt-5 font-semibold">Due {niceDate(picked)}</h3>
      {due.length === 0 && <p className="text-sm text-navy/60">Nothing due on this day.</p>}
      <ul>{due.map((t) => <li key={t.id} className="mt-2 rounded-xl bg-paper p-3 text-sm"><b>{t.title}</b> ({t.subject}), {t.status}</li>)}</ul>
    </section>
  );
}
