import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CustomCursor } from "@/components/CustomCursor";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Marcos Antônio | Web Designer & Front-end Developer",
  description: "Web Designer e Front-end Developer especializado na criação de experiências digitais modernas e sites profissionais.",
  openGraph: {
    title: "Marcos Antônio | Web Designer & Front-end Developer",
    description: "Web Designer e Front-end Developer especializado na criação de experiências digitais modernas e sites profissionais.",
    url: "https://seu-dominio.com",
    siteName: "Marcos Antônio Portfólio",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${inter.variable} scroll-smooth antialiased`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.getItem('theme') === 'dark') {
                  document.documentElement.classList.add('dark');
                } else {
                  document.documentElement.classList.remove('dark');
                }
              } catch (_) {}
            `,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
