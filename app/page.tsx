"use client";
import { useEffect, useState } from "react";
import Calendar from "@/components/Calendar";
import TaskCard from "@/components/TaskCard";
import TaskForm from "@/components/TaskForm";
import { NAME_KEY, PRIORITIES, STATUSES, TASKS_KEY, type Status, type Task } from "@/lib/tasks";

const NAV = [["Dashboard", "⌂"], ["My Tasks", "☰"], ["Calendar", "▦"], ["Completed Tasks", "✓"], ["Settings", "⚙"]] as const;
type View = (typeof NAV)[number][0];

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [name, setName] = useState("Student");
  const [loaded, setLoaded] = useState(false);
  const [view, setView] = useState<View>("Dashboard");
  const [adding, setAdding] = useState(false);
  const [search, setSearch] = useState("");
  const [priority, setPriority] = useState("All");
  const [toast, setToast] = useState("");
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(TASKS_KEY) ?? "[]");
      if (Array.isArray(saved)) setTasks(saved as Task[]);
      setName(localStorage.getItem(NAME_KEY) ?? "Student");
    } catch {
      setToast("Saved data could not be read.");
    }
    setLoaded(true);
  }, []);
  // Save only after loading, so the empty first render never overwrites saved tasks
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
      localStorage.setItem(NAME_KEY, name);
    } catch {
      setToast("Could not save in this browser.");
    }
  }, [tasks, name, loaded]);
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  if (!loaded) return <p className="p-10">Opening your board…</p>;

  const count = (s: Status) => tasks.filter((t) => t.status === s).length;
  const done = count("Completed");
  const percent = tasks.length ? Math.round((done / tasks.length) * 100) : 0;
  const shown = tasks
    .filter((t) => (priority === "All" || t.priority === priority) && `${t.title} ${t.subject}`.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  const columns = view === "Completed Tasks" ? (["Completed"] as const) : STATUSES;

  const changeStatus = (id: string, status: Status) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, status } : t)));
    setToast(`Moved to ${status}`);
  };
  const remove = (id: string) => {
    setTasks(tasks.filter((t) => t.id !== id));
    setToast("Assignment deleted");
  };

  return (
    <div className="min-h-screen md:flex">
      <aside className="bg-navy p-4 text-white md:sticky md:top-0 md:h-screen md:w-60 md:shrink-0 md:p-5">
        <p className="flex items-center gap-2 text-xl font-bold">
          <span className="grid h-9 w-9 -rotate-6 place-items-center rounded-xl bg-lav">S</span>StudyBoard
        </p>
        <nav className="mt-4 flex gap-1 overflow-x-auto md:mt-8 md:flex-col">
          {NAV.map(([label, icon]) => (
            <button key={label} onClick={() => setView(label)} aria-current={view === label ? "page" : undefined}
              className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${view === label ? "bg-white font-semibold text-navy" : "text-white/75 hover:bg-white/10"}`}>
              <span aria-hidden>{icon}</span>{label}
            </button>
          ))}
        </nav>
      </aside>

      <main className="min-w-0 flex-1 p-4 sm:p-8">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-3xl">{view === "Dashboard" ? `Welcome back, ${name || "Student"}` : view}</h1>
            <p className="text-sm text-navy/60">{new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="btn" onClick={() => setAdding(true)}>+ Add assignment</button>
            <button onClick={() => setView("Settings")} aria-label="Profile settings" className="h-11 w-11 rounded-full bg-lav font-bold text-white ring-4 ring-mist">
              {(name.trim()[0] ?? "S").toUpperCase()}
            </button>
          </div>
        </header>

        {view === "Dashboard" && (
          <section className="relative mt-6 overflow-hidden rounded-[2rem] bg-mist p-6 sm:p-8">
            <div aria-hidden className="absolute -right-6 top-6 hidden h-32 w-28 rotate-12 rounded-2xl bg-lav/40 sm:block" />
            <div aria-hidden className="absolute right-12 top-10 hidden h-32 w-28 -rotate-6 rounded-2xl border border-lav bg-white sm:block">
              <p className="mt-8 text-center text-4xl text-lav">✓</p>
            </div>
            <div className="relative max-w-md">
              <h2 className="text-2xl">{!tasks.length ? "Your desk is clear" : done === tasks.length ? "Everything is done" : `${tasks.length - done} still to finish`}</h2>
              <p className="mt-1 text-sm">{done} of {tasks.length} assignments completed ({percent}%)</p>
              <div role="progressbar" aria-label="Completed" aria-valuenow={percent} className="mt-4 h-3 overflow-hidden rounded-full bg-white">
                <div className="h-full rounded-full bg-navy transition-all duration-500" style={{ width: `${percent}%` }} />
              </div>
              <div className="mt-4 flex gap-6 text-sm">
                {STATUSES.map((s) => <p key={s}><b className="block text-2xl">{count(s)}</b>{s}</p>)}
              </div>
            </div>
          </section>
        )}

        {view === "Calendar" ? (
          <div className="mt-6"><Calendar tasks={tasks} /></div>
        ) : view === "Settings" ? (
          <section className="mt-6 max-w-md space-y-5 rounded-3xl border border-mist bg-white p-6">
            <label className="block text-sm font-semibold">Your name
              <input className="field mt-1" maxLength={30} value={name} onChange={(e) => setName(e.target.value)} />
            </label>
            <p className="text-sm text-navy/60">Changes save automatically in this browser.</p>
            <button className="rounded-xl border border-rose-200 px-4 py-2 text-sm font-semibold text-rose-600"
              onClick={() => {
                if (!confirmClear) return setConfirmClear(true);
                setTasks([]); setConfirmClear(false); setToast("All assignments deleted");
              }}>
              {confirmClear ? "Click again to delete everything" : "Delete all assignments"}
            </button>
          </section>
        ) : (
          <>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <input aria-label="Search assignments" className="field" placeholder="Search by title or subject" value={search} onChange={(e) => setSearch(e.target.value)} />
              <select aria-label="Filter by priority" className="field sm:w-44" value={priority} onChange={(e) => setPriority(e.target.value)}>
                <option value="All">All priorities</option>
                {PRIORITIES.map((p) => <option key={p}>{p}</option>)}
              </select>
            </div>
            <div className={`mt-5 grid gap-4 ${columns.length > 1 ? "lg:grid-cols-3" : "max-w-xl"}`}>
              {columns.map((status) => {
                const list = shown.filter((t) => t.status === status);
                return (
                  <section key={status} className="rounded-3xl bg-mist/50 p-3">
                    <h2 className="mb-3 flex justify-between px-1">{status}<span className="rounded-full bg-white px-2.5 text-sm">{list.length}</span></h2>
                    <div className="space-y-3">
                      {list.map((t) => <TaskCard key={t.id} task={t} onStatus={changeStatus} onDelete={remove} />)}
                      {!list.length && (
                        <div className="rounded-2xl border border-dashed border-lav/50 p-6 text-center text-sm text-navy/60">
                          <svg aria-hidden viewBox="0 0 48 48" className="mx-auto mb-2 h-12 w-12 fill-white stroke-lav" strokeWidth="2">
                            <rect x="10" y="6" width="28" height="36" rx="5" /><path d="M17 18h14M17 26h14M17 34h8" />
                          </svg>
                          {search || priority !== "All" ? "No matching assignments." : "Nothing here yet."}
                        </div>
                      )}
                    </div>
                  </section>
                );
              })}
            </div>
          </>
        )}
      </main>

      {adding && (
        <TaskForm onClose={() => setAdding(false)} onAdd={(t) => {
          setTasks([...tasks, { ...t, id: `${Date.now()}-${Math.random().toString(36).slice(2)}`, status: "To Do" }]);
          setAdding(false); setSearch(""); setPriority("All"); setToast("Assignment added");
        }} />
      )}
      <div role="status" className="fixed bottom-5 right-5 z-40">
        {toast && <p className="rounded-xl bg-navy px-4 py-3 text-sm text-white shadow-xl">✓ {toast}</p>}
      </div>
    </div>
  );
}
