import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dashboard — Speed24 Healthcare Admin",
  description: "Speed24 healthcare operations and medicine delivery admin panel",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full overflow-hidden antialiased`}>
      <body className="h-full overflow-hidden">{children}</body>
    </html>
  );
}