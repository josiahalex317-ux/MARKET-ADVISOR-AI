import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MARKET ADVISOR AI",
  description: "AI-assisted multi-market trading command center",
  applicationName: "MARKET ADVISOR AI",
  appleWebApp: { capable: true, title: "Market Advisor", statusBarStyle: "black-translucent" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}