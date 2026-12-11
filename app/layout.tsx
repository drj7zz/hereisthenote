import type { Metadata, Viewport } from "next";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Here Is The Note — BIT 1st Semester Notes | Southcity College, Birgunj",
    template: "%s · Here Is The Note",
  },
  description:
    "Free, openly shared study material for BIT 1st Year 1st Semester students of Southcity College of Science and Technology, Birgunj. Notes and PDFs shared by teachers or taken from publicly available sources, plus assignments written and published by verified students.",
  keywords: [
    "BIT notes",
    "Southcity College Birgunj",
    "BIT first semester",
    "Digital Logic notes",
    "C Programming notes",
    "Mathematics I",
    "Information Technology",
    "English",
    "student assignments",
    "free PDF notes Nepal",
  ],
  authors: [{ name: "Here Is The Note · Southcity College of Science and Technology, Birgunj" }],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: "Here Is The Note",
    title: "Here Is The Note — BIT 1st Semester Notes",
    description:
      "Collection A study material for BIT 1st Year 1st Semester at Southcity College of Science and Technology, Birgunj.",
    url: SITE_URL,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#f7f8f8",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
