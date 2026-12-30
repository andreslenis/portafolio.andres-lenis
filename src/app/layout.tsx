import type { Metadata } from "next";
import { PortfolioProvider } from "@/lib/store/PortfolioContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "Andrés Felipe Lenis — Portafolio",
  description: "Product Owner • Full-Stack • IA",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <PortfolioProvider>{children}</PortfolioProvider>
      </body>
    </html>
  );
}