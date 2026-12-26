import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.tsx", "./components/**/*.tsx"],
  theme: { extend: { colors: { navy: "#1B1E4B", lav: "#8B7CF6", mist: "#EEEBFF", paper: "#FAF9FD" } } },
} satisfies Config;
