import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ToastProvider } from "@/components/Toast";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Devverse IT Solution — Digital Engineering & Product Studio",
  description:
    "Devverse builds business platforms, custom software and digital products around real-world needs.",
  keywords:
    "Devverse, software engineering, business platforms, web development, digital products, ZPOS, ZEMS",
  authors: [{ name: "Devverse IT Solution" }],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${inter.className} min-h-screen antialiased`}>
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
