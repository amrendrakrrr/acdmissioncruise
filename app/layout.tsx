import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/navigator/Footer";
import { Header } from "@/components/navigator/Header";
import { Chat } from "@/components/navigator/Chat";
import { origin, preview } from "@/lib/site";
import { chatAvailable, leadsAvailable } from "@/lib/integrations";

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: { default: "AdmissionCruise | University and Course Discovery", template: "%s | AdmissionCruise" },
  description: "Explore universities, find courses and scholarships, and get admissions guidance in India and abroad.",
  robots: preview ? { index: false, follow: false } : undefined,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a href="#main-content" className="skip-link">Skip to content</a>
        <Header />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <Footer />
        <Chat available={chatAvailable()} leads={leadsAvailable()} />
      </body>
    </html>
  );
}
