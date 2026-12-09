// src/app/layout.tsx
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://integer.ae"),
  title: {
    default: "Industrial Spare Parts & Commercial Brokerage | INTEGER UAE",
    template: "%s | INTEGER",
  },
  description:
    "Integer WW FZ-LLC — heavy equipment and machinery spare parts trading and commercial brokerage, licensed by RAKEZ, Ras Al Khaimah, UAE.",
  openGraph: {
    title: "INTEGER WW FZ-LLC",
    description:
      "Heavy equipment and machinery spare parts trading and commercial brokerage within the scope of our RAKEZ commercial licence.",
    url: "https://integer.ae",
    siteName: "INTEGER",
    images: ["https://integer.ae/og-integer.jpg"],
    emails: ["mail@integer.ae"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["https://integer.ae/og-integer.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0ea5e9", // Sky blue
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.className} bg-white text-slate-900 antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}
