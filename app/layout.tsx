import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Veltous | Building Systems That Last",
  description:
    "From robust software architecture to future industrial foundations. We build systems that last.",
  openGraph: {
    title: "Veltous | Building Systems That Last",
    description:
      "From robust software architecture to future industrial foundations. We build systems that last.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen antialiased font-sans bg-veltous-bg text-zinc-100">
        {children}
      </body>
    </html>
  );
}
