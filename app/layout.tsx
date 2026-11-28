import type { Metadata, Viewport } from "next";
import { Anton, Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { ScrollProgress } from "@/components/ScrollProgress";
import { CustomCursor } from "@/components/CustomCursor";
import { TabTitleGuard } from "@/components/TabTitleGuard";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#EA580C",
};

export const metadata: Metadata = {
  title: "Yadyamini Saxena · AI Ops & Project Leadership",
  description:
    "Senior Project Coordinator at NTT DATA & AI Operations Strategist. Delivered 100+ AI & data annotation projects across 2,000+ specialists.",
  keywords: [
    "Yadyamini Saxena",
    "Senior Project Coordinator",
    "NTT DATA",
    "AI Operations",
    "Data Annotation Operations",
    "Workforce Strategist",
    "Vendor Management",
    "SLA Governance",
    "MBA",
    "Bengaluru",
  ],
  openGraph: {
    title: "Yadyamini Saxena · AI Ops & Project Leadership",
    description:
      "Senior Project Coordinator at NTT DATA & AI Operations Strategist. Delivered 100+ AI & data annotation projects across 2,000+ specialists.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${cormorant.variable} ${jakarta.variable}`}
    >
      <body className="bg-[#FAF7F2] text-[#14110F] antialiased selection:bg-[#EA580C] selection:text-white">
        <SmoothScrollProvider>
          <TabTitleGuard />
          <CustomCursor />
          <ScrollProgress />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
