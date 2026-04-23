import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CIS MU Portal | Student Applications",
  description: "Official application portal for university students to join Code Clouders.",
  icons: {
    icon: "/favicon.png",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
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
