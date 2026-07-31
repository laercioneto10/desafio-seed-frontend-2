import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Vitrine Interativa - Desafio Seed",
  description: "Desafio Front-End 2026.2",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.className} bg-gray-50 text-gray-900 min-h-screen flex flex-col`}>
        <header className="bg-slate-900 text-white p-4 shadow-md">
          <div className="container mx-auto flex justify-between items-center">
            <h1 className="text-xl font-bold">Seed-Dashboard</h1>
            <nav>
              <Link href="/" className="mr-4 hover:text-blue-400">Início</Link>
              <Link href="/explorar" className="hover:text-blue-400">Explorar Vitrine</Link>
            </nav>
          </div>
        </header>
        
        <main className="flex-grow container mx-auto p-4">
          {children}
        </main>

        <footer className="bg-slate-200 text-center p-4 mt-8">
          <p className="text-sm text-gray-600">Desafio Front-End 2026.2 - Next.js & APIs</p>
        </footer>
      </body>
    </html>
  );
}