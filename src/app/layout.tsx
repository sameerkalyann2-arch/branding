import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/providers/cart-provider";
import { SmoothScrollProvider } from "@/providers/smooth-scroll-provider";
import Header from "@/components/header";
import Footer from "@/components/footer";
import CartDrawer from "@/components/cart-drawer";
import CustomCursor from "@/components/custom-cursor";
import Preloader from "@/components/preloader";

const sg = Space_Grotesk({
  variable: "--font-sg",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "THEMA — Objects of Intention",
  description: "A curated collection of timeless design objects. Material, form, and purpose.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${sg.variable} lenis lenis-smooth`}>
      <body className="min-h-screen flex flex-col antialiased">
        <Preloader />
        <CartProvider>
          <SmoothScrollProvider>
            <CustomCursor />
            <Header />
            <div className="flex-1">
              {children}
            </div>
            <Footer />
            <CartDrawer />
          </SmoothScrollProvider>
        </CartProvider>
      </body>
    </html>
  );
}
