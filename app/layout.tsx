import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "StudyBoard – Student Task Manager", description: "Plan assignments and track progress." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:wght@600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
