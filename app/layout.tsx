import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Calendar Web",
  description: "A responsive, week-view calendar with add events API. Calendar built with Next.js, TypeScript, Tailwind CSS, and MongoDB.",
};

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}>
        <div className="min-h-screen flex">
          <main className="flex-1 p-4 md:p-8 space-y-6">{children}</main>
        </div>
      </body>
    </html>
  );
};

export default RootLayout;
