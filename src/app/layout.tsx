import "./globals.css";
import { ReactNode } from "react";
import type { Metadata } from "next";
import { Anek_Latin } from "next/font/google";
import FloatingContact from "../components/FloatingContact";
import Footer from "../components/Footer";
import GoogleAnalytics from "../components/GoogleAnalytics";
import Navbar from "../components/Navbar";

const anek = Anek_Latin({
  subsets: ["latin"],
  variable: "--font-anek",
});

export const metadata: Metadata = {
  title: "RKSS Consultants",
  description: "Insight-Driven. Impact-Focused. Client-Centered.",
  metadataBase: new URL("https://www.rkssconsultants.com"),
  alternates: {
    // Relative, so that each page is canonical to itself and not to the home page.
    canonical: "./",
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={anek.variable}>
      <body className="font-sans">
        <GoogleAnalytics />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}
