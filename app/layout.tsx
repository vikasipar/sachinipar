import type { Metadata } from "next";
import { Caveat, Schibsted_Grotesk, Yarndings_20 } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/global/Navbar";

const schibstedGrotesk = Schibsted_Grotesk({
  variable: "--font-schibsted_grotesk",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
});

const vip = Yarndings_20({
  variable: "--font-vip",
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Sachin Ipar | Electronics & Telecomm. Engineer",
  description: "Sachin Ipar, A third-year Electronics & Telecomm. Engineering student.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${schibstedGrotesk.variable} ${caveat.variable} ${vip.variable} antialiased font-sip`}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
