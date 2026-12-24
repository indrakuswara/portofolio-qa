import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://portofolio-qa.indrakus15.workers.dev"),
  title: "Indra Kuswara | QA Engineer",
  description:
    "QA Engineer with 7+ years of experience in SaaS, supply chain, and digital media. Playwright automation, API and performance testing. Regression time cut by 75%, 95% release coverage.",
  openGraph: {
    title: "Indra Kuswara | QA Engineer",
    description:
      "QA Engineer based in Bekasi, Indonesia. Automation, API and performance testing, with work samples: test plan, test cases, bug report, checklist.",
    type: "website",
    images: ["/og-preview.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
