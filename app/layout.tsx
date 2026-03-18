import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://senthur-ravi-portfolio.vercel.app"),
  title: "Senthur Ravi | Software Engineer",
  description:
    "Personal portfolio of Senthur Ravi, Software Engineer focused on backend systems, cloud-native applications, and AI-driven data platforms.",
  keywords: [
    "Senthur Ravi",
    "Software Engineer",
    "Backend Engineer",
    "Data Engineer",
    "Spring Boot",
    "AWS",
    "Snowflake",
    "dbt",
    "Portfolio"
  ],
  openGraph: {
    title: "Senthur Ravi | Software Engineer",
    description:
      "Building scalable backend systems and AI-driven data platforms.",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Senthur Ravi | Software Engineer",
    description:
      "Building scalable backend systems and AI-driven data platforms."
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-grain`}>{children}</body>
    </html>
  );
}
