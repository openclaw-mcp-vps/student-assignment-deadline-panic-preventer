import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DeadlineSaver – Prevent Last-Minute Assignment Panic",
  description: "Break down assignments into daily tasks with smart scheduling and reminders. Stop cramming, start succeeding."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="a638a780-f1a5-4af6-99dd-bf39b6aa306e"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
