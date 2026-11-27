import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Deepak Kumar Thakur | AI & Application Developer",
  description:
    "Portfolio of Deepak Kumar Thakur — AI & Application Developer building production Agentic AI systems, Custom Salesforce MCP servers, and Java Spring Boot + LangChain4j backends.",
  openGraph: {
    title: "Deepak Kumar Thakur | AI & Application Developer",
    description:
      "2 years building production Agentic AI systems, Custom MCP servers, LangChain4j pipelines (>90% eval accuracy), and Salesforce enterprise backends.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
