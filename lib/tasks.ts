export const STATUSES = ["To Do", "In Progress", "Completed"] as const;
export const PRIORITIES = ["High", "Medium", "Low"] as const;
export type Status = (typeof STATUSES)[number];
export type Priority = (typeof PRIORITIES)[number];
export type Task = { id: string; title: string; subject: string; dueDate: string; priority: Priority; status: Status };
export const TASKS_KEY = "studyboard-tasks";
export const NAME_KEY = "studyboard-name";
/** Local date as YYYY-MM-DD */
export const toKey = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const niceDate = (key: string) =>
  new Date(key + "T00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
