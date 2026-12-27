import type { Metadata } from "next";
import "./globals.css";
import { EditorialHeader } from "@/components/EditorialHeader";
import { EditorialFooter } from "@/components/EditorialFooter";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.VERCEL_URL ? "https://" + process.env.VERCEL_URL : "https://personal-portfolio-chi-livid.vercel.app"),
  title: { default: "Deepak Kumar Thakur | Salesforce & Backend Engineer", template: "%s · Deepak Thakur" },
  description: "Engineering intelligent systems. Selected work in enterprise integrations, backend engineering, document generation and AI-assisted automation.",
  openGraph: {
    title: "Deepak Kumar Thakur | Engineering intelligent systems",
    description: "Selected engineering work, case studies and experiments in enterprise systems and AI.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <EditorialHeader/>
        {children}
        <EditorialFooter/>
      </body>
    </html>
  );
}
