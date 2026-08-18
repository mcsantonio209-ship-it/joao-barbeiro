import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "João Barbeiro - Curso e Barbearia",
  description: "Aprenda os fundamentos da barbearia ou agende o seu horário.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
