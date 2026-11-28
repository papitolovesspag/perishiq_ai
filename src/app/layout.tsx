import type { Metadata } from "next";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "PerishIQ | Dynamic Shelf-Life AI for Cold-Chain Logistics & Retail",
  description:
    "End-to-end kinetic biochemical decay modeling, predictive Residual Shelf-Life (RSL) estimation, and autonomous 3PL rerouting & POS markdowns.",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-background text-foreground font-sans antialiased selection:bg-cyan-500/30 selection:text-cyan-700 dark:selection:text-cyan-200">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
