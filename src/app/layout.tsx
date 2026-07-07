import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ToastProvider } from "@/components/Toast";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Devverse IT Solution - Innovative Technology Partner",
  description: "Building exceptional digital experiences with cutting-edge technology. Web development, mobile apps, AI solutions, and cloud services.",
  keywords: "web development, mobile apps, AI solutions, cloud services, software development",
  authors: [{ name: "Devverse IT Solution" }],
  icons: {
    icon: [
      {
        url: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='20' fill='%23FFC107'/><text x='50' y='68' font-size='55' font-weight='bold' text-anchor='middle' fill='%230F172A'>D</text></svg>",
        type: "image/svg+xml",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth dark" suppressHydrationWarning>
      <body className={`${inter.className} min-h-screen flex flex-col antialiased`} suppressHydrationWarning>
        <ToastProvider>
          {children}
        </ToastProvider>
      </body>
    </html>
  );
}
