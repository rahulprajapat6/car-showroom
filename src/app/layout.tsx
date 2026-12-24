import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AutoVault Showroom | Next-Gen Cars + Remote MCP",
  description: "Explore our car showroom and connect directly via Claude Remote MCP.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
