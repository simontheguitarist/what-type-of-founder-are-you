import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "What Kind of Founder Are You?",
  description: "Ein Startup-Parodie-Quiz fuer Builder, Pitchdecks und Scope Creep.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
