import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MessengerButton from "@/components/MessengerButton";
import { DemoRibbon } from "@/components/Sections";
import { site } from "@/config/site";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${site.fullName} | Dentist in Davao City`,
    template: `%s | ${site.fullName}`,
  },
  description: site.tagline,
  openGraph: {
    title: site.fullName,
    description: site.tagline,
    type: "website",
    locale: "en_PH",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body>
        <DemoRibbon />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <MessengerButton />
      </body>
    </html>
  );
}
