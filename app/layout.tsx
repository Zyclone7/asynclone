import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gian Carlo Pilla",
  description: "Portfolio and projects by Gian Carlo Pilla",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
