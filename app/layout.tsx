import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Preloader } from "@/components/ui/Preloader";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Navbar } from "@/components/ui/Navbar";
import { CartDrawer } from "@/components/ui/CartDrawer";
import { FlyToCartOverlay } from "@/components/ui/FlyToCartOverlay";
import { SmoothScrollAndTransition } from "@/components/ui/SmoothScrollAndTransition";
import { ContactFooter } from "@/components/sections/ContactFooter";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Amma Avakaya | Authentic Andhra & Telangana Pickles",
  description:
    "The Taste of Amma's Kitchen. Handmade Andhra and Telangana pickles, podis, and festive sweets made with cold-pressed oil and no preservatives.",
  keywords: [
    "Amma Avakaya",
    "Mango Avakaya",
    "Gongura Pickle",
    "Andhra pickles online",
    "Telangana pickles",
    "Kandi Podi",
    "Pootharekulu",
    "Chekkalu",
  ],
  openGraph: {
    title: "Amma Avakaya — Authentic Andhra & Telangana Pickles",
    description:
      "Handmade Andhra and Telangana pickles, made with cold-pressed oil and no preservatives.",
    type: "website",
    locale: "en_US",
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
      className={`${playfair.variable} ${jakarta.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-[#FDF8EE] text-[#3B2314]">
        <Preloader />
        <CustomCursor />
        <FlyToCartOverlay />
        <Navbar />
        <CartDrawer />
        <SmoothScrollAndTransition>
          <main className="flex-1">{children}</main>
          <ContactFooter />
        </SmoothScrollAndTransition>
      </body>
    </html>
  );
}
