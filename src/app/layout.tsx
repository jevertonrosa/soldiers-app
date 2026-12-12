import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource/inter/400.css";
import "@fontsource/inter/600.css";
import "@fontsource/barlow-condensed/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Soldiers Barber Shop | Agenda e gestão",
  description: "Área de gestão da Soldiers Barber Shop, em Três Cachoeiras.",
  icons: { apple: "/brand/soldiers.png" },
  appleWebApp: { capable: true, title: "Soldiers" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className="dark">
      <body className="flex min-h-svh flex-col">
        {children}
      </body>
    </html>
  );
}
