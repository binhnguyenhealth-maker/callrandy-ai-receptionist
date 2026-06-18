import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CallRandy AI Receptionist",
  description: "A live-ready Retell and n8n home-services receptionist demo."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
