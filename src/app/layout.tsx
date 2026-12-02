import type { Metadata } from "next";
import "./globals.css";
import "../../styles.css";
import "./brand.css";

export const metadata: Metadata = {
  title: "Upright Vision Global Resources | Connecting Nigerian Enterprise to Global Opportunities",
  description: "Upright Vision Global Resources Limited is a Nigerian business consultancy, trade, export facilitation, solid-mineral opportunities, and international recruitment partner.",
  applicationName: "Upright Vision Global Resources Limited",
  openGraph: {
    title: "Upright Vision Global Resources",
    description: "Connecting Nigerian enterprise to global opportunities through consultancy, trade, export facilitation and workforce solutions.",
    siteName: "Upright Vision Global Resources Limited",
    locale: "en_NG",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Upright Vision Global Resources",
    description: "Connecting Nigerian enterprise to global opportunities.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
