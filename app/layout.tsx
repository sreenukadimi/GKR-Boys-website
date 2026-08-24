import type { Metadata } from "next";
import "./globals.css";
import { siteInfo } from "@/data/site-data";

export const metadata: Metadata = {
  title: `${siteInfo.groupName} | ${siteInfo.villageName} Ganesh Chaturthi`,
  description: siteInfo.tagline,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
