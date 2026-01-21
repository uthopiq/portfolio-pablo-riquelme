import "./globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "Portfolio",
  description: "Portfolio profesional",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-slate-950 text-slate-100">
        {children}
      </body>
    </html>
  );
}
