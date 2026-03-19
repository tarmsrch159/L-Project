import type { Metadata } from "next";
import { Mali } from "next/font/google";
import "./globals.css";

const mali = Mali({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin", "thai"],
  variable: "--font-mali",
});

export const metadata: Metadata = {
  title: "For My Love 💖",
  description: "A cute website for the best girlfriend ever!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className={`${mali.variable} font-sans antialiased`}>
      <body className="min-h-screen flex flex-col bg-pink-50 text-pink-900 selection:bg-pink-300 selection:text-white">
        {children}
      </body>
    </html>
  );
}
