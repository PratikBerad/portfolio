import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pratik Berad | Data Analyst Portfolio",
  description:
    "Portfolio of Pratik Berad showcasing Data Analytics, Power BI, SQL, Python, Excel, and Dashboard projects.",
  keywords: [
    "Pratik Berad",
    "Data Analyst",
    "Power BI",
    "SQL",
    "Python",
    "Portfolio",
  ],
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